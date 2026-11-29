'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import { FiPause, FiPlay, FiShare2, FiSquare, FiVolume2 } from 'react-icons/fi';

export default function EditorialReader({ title, body, category, date, children, relatedContent }) {
  const paragraphs = useMemo(
    () => body.split(/\r?\n\s*\r?\n/).map((text) => text.trim()).filter(Boolean),
    [body]
  );
  const [reading, setReading] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeParagraph, setActiveParagraph] = useState(-1);
  const [message, setMessage] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const readingRef = useRef(false);
  const sessionRef = useRef(0);

  function speakParagraph(index, session) {
    if (!readingRef.current || sessionRef.current !== session) return;

    const utterance = new window.SpeechSynthesisUtterance(paragraphs[index]);
    utterance.lang = 'en-IN';
    utterance.onstart = () => {
      if (sessionRef.current === session) {
        setActiveParagraph(index);
        setMessage(`Reading paragraph ${index + 1} of ${paragraphs.length}.`);
      }
    };
    utterance.onend = () => {
      if (!readingRef.current || sessionRef.current !== session) return;
      if (index + 1 < paragraphs.length) {
        speakParagraph(index + 1, session);
      } else {
        readingRef.current = false;
        setReading(false);
        setPaused(false);
        setActiveParagraph(-1);
        setMessage('Finished reading.');
      }
    };
    utterance.onerror = (event) => {
      if (!readingRef.current || sessionRef.current !== session) return;
      readingRef.current = false;
      setReading(false);
      setPaused(false);
      setActiveParagraph(-1);
      setMessage(`Audio playback stopped: ${event.error}.`);
    };
    window.speechSynthesis.speak(utterance);
  }

  function startReading() {
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
      setMessage('Audio reading is not supported in this browser.');
      return;
    }
    if (!paragraphs.length) {
      setMessage('There is no article text to read.');
      return;
    }

    const session = ++sessionRef.current;
    window.speechSynthesis.cancel();
    readingRef.current = true;
    setReading(true);
    setPaused(false);
    setActiveParagraph(0);
    setMessage(`Reading paragraph 1 of ${paragraphs.length}.`);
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
      setMessage(`Reading paragraph ${activeParagraph + 1} of ${paragraphs.length}.`);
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
    setActiveParagraph(-1);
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
        <div className="editorial-article-category-date">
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
      {children}
      <div className="editorial-article-body">
        {paragraphs.map((paragraph, index) => (
          <p key={index} aria-current={activeParagraph === index ? 'true' : undefined}>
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
