'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { FiPause, FiPlay, FiShare2, FiSquare, FiVolume2 } from 'react-icons/fi';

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

  function speakParagraph(index, session) {
    if (!readingRef.current || sessionRef.current !== session) return;

    const utterance = new window.SpeechSynthesisUtterance(segments[index].text);
    utterance.lang = 'en-IN';
    utterance.onstart = () => {
      if (sessionRef.current === session) {
        setActiveSegment(index);
        setMessage(`Reading section ${index + 1} of ${segments.length}.`);
      }
    };
    utterance.onend = () => {
      if (!readingRef.current || sessionRef.current !== session) return;
      if (index + 1 < segments.length) {
        speakParagraph(index + 1, session);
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
      readingRef.current = false;
      setReading(false);
      setPaused(false);
      setActiveSegment(-1);
      setMessage(`Audio playback stopped: ${event.error}.`);
    };
    window.speechSynthesis.speak(utterance);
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
    window.speechSynthesis.cancel();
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
    return () => {
      sessionRef.current += 1;
      readingRef.current = false;
      window.speechSynthesis?.cancel();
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
