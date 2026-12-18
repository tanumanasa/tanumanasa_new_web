'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { FiPause, FiPlay, FiShare2, FiSquare, FiVolume2 } from 'react-icons/fi';

function pickClearVoice(voices) {
  const english = voices.filter((v) => v.lang?.toLowerCase().startsWith('en'));
  if (!english.length) return voices[0] || null;

  const femaleNames = /(neerja|aria|jenny|libby|sonia|veena|samantha|ava|allison|zoe|serena|karen|moira|tessa|heera|zira|hazel|susan|kate|emma|female|woman)/;
  const maleNames = /(david|mark|ravi|george|daniel|rishi|alex|prabhat|ryan|guy|christopher|eric|roger|steffan|andrew|brian|thomas|oliver|male|man\b)/;

  const score = (v) => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    let s = 0;
    if (femaleNames.test(name)) s += 140;
    if (maleNames.test(name)) s -= 160;
    if (/(natural|neural|online)/.test(name)) s += 110;
    if (/(google uk english female|google us english|enhanced|premium|wavenet|studio)/.test(name)) s += 80;
    else if (/google/.test(name)) s += 55;
    if (!v.localService) s += 25;
    if (lang === 'en-in') s += 15;
    else if (lang === 'en-gb' || lang === 'en-us') s += 10;
    if (v.default) s += 2;
    return s;
  };

  return [...english].sort((a, b) => score(b) - score(a))[0];
}

function normalizeSpeechText(text) {
  return String(text || '')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/;\s*/g, ', ')
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoChunks(text, maxLen = 380) {
  const clean = normalizeSpeechText(text);
  if (!clean || clean.length <= maxLen) return clean ? [clean] : [];

  const sentences = clean.split(/(?<=[.!?])\s+/);
  const chunks = [];
  let buffer = '';

  for (const sentence of sentences) {
    if (!buffer) {
      buffer = sentence;
    } else if (buffer.length + 1 + sentence.length <= maxLen) {
      buffer += ` ${sentence}`;
    } else {
      chunks.push(buffer);
      buffer = sentence;
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks;
}

export default function EditorialReader({ title, summary, body, category, date, imageUrl, relatedContent }) {
  const paragraphs = useMemo(
    () => body.split(/\r?\n\s*\r?\n/).map((text) => text.trim()).filter(Boolean),
    [body]
  );
  const segments = useMemo(
    () => [
      { text: `${category}. ${date}` },
      { text: title },
      { text: summary },
      ...paragraphs.map((text) => ({ text })),
    ],
    [category, date, paragraphs, summary, title]
  );
  const [reading, setReading] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeSegment, setActiveSegment] = useState(-1);
  const [message, setMessage] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const readingRef = useRef(false);
  const sessionRef = useRef(0);
  const voiceRef = useRef(null);
  const pauseTimerRef = useRef(null);

  function clearPauseTimer() {
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }

  function speakChunk(index, chunks, chunkIndex, session) {
    if (!readingRef.current || sessionRef.current !== session) return;

    const text = chunks[chunkIndex];
    if (!text) {
      if (index + 1 < segments.length) {
        clearPauseTimer();
        pauseTimerRef.current = setTimeout(() => {
          speakParagraph(index + 1, session);
        }, 120);
      } else {
        readingRef.current = false;
        setReading(false);
        setPaused(false);
        setActiveSegment(-1);
        setMessage('Finished reading.');
      }
      return;
    }

    const utterance = new window.SpeechSynthesisUtterance(text);
    const voice = voiceRef.current || pickClearVoice(window.speechSynthesis.getVoices());
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'en-IN';
    }
    utterance.rate = 0.93;
    utterance.pitch = 0.98;
    utterance.volume = 0.92;

    utterance.onstart = () => {
      if (sessionRef.current === session && chunkIndex === 0) {
        setActiveSegment(index);
        setMessage(`Reading section ${index + 1} of ${segments.length}.`);
      }
    };
    utterance.onend = () => {
      if (!readingRef.current || sessionRef.current !== session) return;
      if (chunkIndex + 1 < chunks.length) {
        speakChunk(index, chunks, chunkIndex + 1, session);
      } else if (index + 1 < segments.length) {
        clearPauseTimer();
        const pauseMs = index < 2 ? 200 : 140;
        pauseTimerRef.current = setTimeout(() => {
          speakParagraph(index + 1, session);
        }, pauseMs);
      } else {
        readingRef.current = false;
        setReading(false);
        setPaused(false);
        setActiveSegment(-1);
        setMessage('Finished reading.');
      }
    };
    utterance.onerror = (event) => {
      if (!readingRef.current || sessionRef.current !== session) return;
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      readingRef.current = false;
      setReading(false);
      setPaused(false);
      setActiveSegment(-1);
      setMessage(`Audio playback stopped: ${event.error}.`);
    };
    window.speechSynthesis.speak(utterance);
  }

  function speakParagraph(index, session) {
    if (!readingRef.current || sessionRef.current !== session) return;
    const chunks = splitIntoChunks(segments[index]?.text);
    speakChunk(index, chunks, 0, session);
  }

  function startReading() {
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
      setMessage('Audio reading is not supported in this browser.');
      return;
    }
    if (!segments.length) {
      setMessage('There is no article text to read.');
      return;
    }

    const session = ++sessionRef.current;
    clearPauseTimer();
    window.speechSynthesis.cancel();
    voiceRef.current = pickClearVoice(window.speechSynthesis.getVoices());
    readingRef.current = true;
    setReading(true);
    setPaused(false);
    setActiveSegment(0);
    setMessage(`Reading section 1 of ${segments.length}.`);
    speakParagraph(0, session);
  }

  function toggleReading() {
    if (!reading) {
      startReading();
      return;
    }
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      setMessage(`Reading section ${activeSegment + 1} of ${segments.length}.`);
    } else {
      window.speechSynthesis.pause();
      setPaused(true);
      setMessage('Reading paused.');
    }
  }

  function stopReading() {
    sessionRef.current += 1;
    readingRef.current = false;
    clearPauseTimer();
    window.speechSynthesis?.cancel();
    setReading(false);
    setPaused(false);
    setActiveSegment(-1);
    setMessage('Reading stopped.');
  }

  async function shareArticle() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        setMessage('');
      } catch (error) {
        if (error.name !== 'AbortError') setMessage('Unable to share this article.');
      }
      return;
    }

    if (!navigator.clipboard?.writeText) {
      setMessage('Sharing is not supported in this browser.');
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Article link copied.');
    } catch {
      setMessage('Unable to copy the article link.');
    }
  }

  useEffect(() => {
    setShareUrl(window.location.href);
    const synth = window.speechSynthesis;
    const syncVoice = () => {
      if (!synth) return;
      voiceRef.current = pickClearVoice(synth.getVoices());
    };
    syncVoice();
    synth?.addEventListener?.('voiceschanged', syncVoice);
    return () => {
      sessionRef.current += 1;
      readingRef.current = false;
      clearPauseTimer();
      synth?.removeEventListener?.('voiceschanged', syncVoice);
      synth?.cancel();
    };
  }, []);

  const encodedUrl = encodeURIComponent(shareUrl);

  return (
    <>
      <div className="editorial-article-meta-row">
        <div className="editorial-article-category-date" aria-current={activeSegment === 0 ? 'true' : undefined}>
          {category.toUpperCase()} · {date}
        </div>
        <div className="editorial-reader-toolbar" aria-label="Article tools">
          <button type="button" onClick={toggleReading} aria-label={reading ? (paused ? 'Resume reading' : 'Pause reading') : 'Read article aloud'} title={reading ? (paused ? 'Resume reading' : 'Pause reading') : 'Read article aloud'}>
            {reading ? (paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />) : <FiVolume2 aria-hidden="true" />}
          </button>
          {reading && (
            <button type="button" onClick={stopReading} aria-label="Stop reading" title="Stop reading">
              <FiSquare aria-hidden="true" />
            </button>
          )}
          <button type="button" onClick={shareArticle} aria-label="Share article" title="Share article">
            <FiShare2 aria-hidden="true" />
          </button>
        </div>
      </div>
      {message && <p className="editorial-reader-status" role="status">{message}</p>}
      <h1
        className="editorial-article-title"
        aria-current={activeSegment === 1 ? 'true' : undefined}
        style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '52px', lineHeight: '1.08', color: '#2A1620', margin: '0 0 22px', fontWeight: '600', letterSpacing: '-0.015em' }}
      >
        {title}
      </h1>
      <p
        className="editorial-article-summary"
        aria-current={activeSegment === 2 ? 'true' : undefined}
        style={{ fontFamily: 'Manrope,sans-serif', fontSize: '19px', lineHeight: '1.7', color: '#6B4E5E', margin: '0 0 42px' }}
      >
        {summary}
      </p>
      {imageUrl && (
        <div className="editorial-article-cover">
          <img src={imageUrl} alt={title} />
        </div>
      )}
      <div className="editorial-article-body">
        {paragraphs.map((paragraph, index) => (
          <p key={index} aria-current={activeSegment === index + 3 ? 'true' : undefined}>
            {paragraph}
          </p>
        ))}
      </div>
      {relatedContent}
      <nav className="editorial-social-share" aria-label="Share this article">
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" title="Share on LinkedIn">
          <FaLinkedinIn aria-hidden="true" />
        </a>
        <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter" title="Share on Twitter">
          <FaTwitter aria-hidden="true" />
        </a>
      </nav>
    </>
  );
}
