'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { countEditorialTitleWords, EDITORIAL_TITLE_WORD_LIMIT } from '@/lib/editorial-validation';
import { saveEditorialContent } from './actions';

const formatDate = (value) => new Date(value).toLocaleDateString('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
});

export default function EditorialForm({ kind, config, editing, initialPublishDate, resourceCategories = [] }) {
  const [title, setTitle] = useState(editing?.title || '');
  const [titleError, setTitleError] = useState('');
  const [category, setCategory] = useState(editing?.category || config.category);
  const [summary, setSummary] = useState(editing?.summary || '');
  const [publishDate, setPublishDate] = useState(initialPublishDate);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const isBlog = kind === 'blog';
  const currentImage = editing?.image_filename
    ? `/api/editorial-images/${editing.image_filename}`
    : null;
  const previewImage = uploadedImageUrl || currentImage;
  const previewDate = `${publishDate}T12:00:00+05:30`;

  useEffect(() => {
    if (!imageFile) {
      setUploadedImageUrl('');
      return undefined;
    }

    const imageUrl = URL.createObjectURL(imageFile);
    setUploadedImageUrl(imageUrl);
    return () => URL.revokeObjectURL(imageUrl);
  }, [imageFile]);

  return (
    <form
      action={saveEditorialContent}
      className="stack"
      onSubmit={(event) => {
        if (countEditorialTitleWords(title) > EDITORIAL_TITLE_WORD_LIMIT) {
          event.preventDefault();
          setTitleError(`Titles can contain no more than ${EDITORIAL_TITLE_WORD_LIMIT} words.`);
        }
      }}
    >
      <input type="hidden" name="kind" value={kind} />
      {editing && <input type="hidden" name="id" value={editing.id} />}
      <label htmlFor="editorial-title">Title</label>
      <input
        id="editorial-title"
        name="title"
        required
        maxLength={180}
        placeholder={isBlog ? "Enter resource title" : "Enter newsroom title"}
        value={title}
        onChange={(event) => {
          setTitle(event.target.value);
          setTitleError('');
        }}
      />
      <p className={`editorial-image-help${titleError ? ' editorial-word-limit-error' : ''}`} role={titleError ? 'alert' : undefined}>
        {countEditorialTitleWords(title)} / {EDITORIAL_TITLE_WORD_LIMIT} words
        {titleError && ` — ${titleError}`}
      </p>

      <label htmlFor="editorial-slug">URL slug</label>
      <input
        id="editorial-slug"
        name="slug"
        required
        maxLength={120}
        pattern="[A-Za-z0-9-]+"
        title="Use letters, numbers, and hyphens."
        placeholder={isBlog ? "e.g. multilingual-ai-guide" : "e.g. tanumanasa-announcement"}
        defaultValue={editing?.slug || ''}
      />

      <label htmlFor="editorial-category">Category</label>
      {isBlog ? (
        <select
          id="editorial-category"
          name="category"
          required
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {resourceCategories.map((resourceCategory) => (
            <option key={resourceCategory.id} value={resourceCategory.name}>{resourceCategory.name}</option>
          ))}
        </select>
      ) : (
        <input
          id="editorial-category"
          name="category"
          required
          maxLength={60}
          placeholder={isBlog ? "Enter resource category" : "Enter newsroom category"}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        />
      )}

      <label htmlFor="editorial-publish-date">Card date</label>
      <input
        id="editorial-publish-date"
        name="publishDate"
        type="date"
        required
        value={publishDate}
        onChange={(event) => setPublishDate(event.target.value)}
      />

      <label htmlFor="editorial-summary">Summary</label>
      <textarea
        id="editorial-summary"
        name="summary"
        required
        maxLength={500}
        rows={3}
        placeholder={isBlog ? "Write a short summary for the resource card" : "Write a short summary for the newsroom card"}
        value={summary}
        onChange={(event) => setSummary(event.target.value)}
      />

      <label htmlFor="editorial-image">Cover image <span className="muted">(JPEG, PNG or WebP · max 5 MB)</span></label>
      <input
        id="editorial-image"
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => setImageFile(event.target.files?.[0] || null)}
      />
      <p className="editorial-image-help">{currentImage ? 'Leave this blank to keep the current image.' : `Optional. Add a cover image for the ${isBlog ? 'resource' : 'news'} card and article page.`}</p>

      <label htmlFor="editorial-body">Article body <span className="muted">(plain text; separate paragraphs with a blank line)</span></label>
      <textarea
        id="editorial-body"
        name="body"
        required
        maxLength={50000}
        rows={12}
        placeholder={isBlog ? "Write the resource article body..." : "Write the newsroom article body..."}
        defaultValue={editing?.body || ''}
      />

      <button
        className="editorial-preview-toggle"
        type="button"
        aria-expanded={showPreview}
        aria-controls="editorial-card-preview"
        onClick={() => setShowPreview((visible) => !visible)}
      >
        {showPreview ? 'Hide card preview' : 'Preview card'}
      </button>
      {showPreview && (
        <section
          id="editorial-card-preview"
          className={`editorial-card-preview${isBlog ? ' tm-grid3-resources' : ' tm-grid3-news'}`}
          aria-label="Card preview"
        >
          <h3>Card preview</h3>
          <article
            className={`tm-card${isBlog ? ' tm-resource-card' : previewImage ? ' tm-news-card' : ''}`}
            data-category={isBlog ? (category || 'Blog').trim().toLowerCase() : undefined}
          >
            {isBlog ? (
              <>
                <div className="tm-resource-visual" aria-hidden="true">
                  {previewImage ? (
                    <img className="tm-resource-image" src={previewImage} alt="" />
                  ) : (
                    <div className="tm-resource-art tm-resource-art--0">
                      <span className="tm-resource-art__eyebrow">TANUMANASA / FIELD NOTES</span>
                      <span className="tm-resource-art__orb" />
                      <span className="tm-resource-art__glyph">Aa</span>
                      <span className="tm-resource-art__caption">{category || 'Blog'}</span>
                    </div>
                  )}
                  <span className="tm-resource-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="tm-resource-content">
                  <div className="meta"><span className="date">{formatDate(previewDate)}</span></div>
                  <h3>{title || 'Your title will appear here'}</h3>
                  <p>{summary || 'Your summary will appear here.'}</p>
                  <span className="cat">{category || 'Blog'}</span>
                </div>
              </>
            ) : (
              <>
                {previewImage && (
                  <div className="tm-news-visual" aria-hidden="true">
                    <img src={previewImage} alt="" />
                  </div>
                )}
                <div className={previewImage ? 'tm-news-content' : ''}>
                  <div className="meta">
                    <span className="cat">{category || 'Press Releases'}</span>
                    <span className="date">{formatDate(previewDate)}</span>
                  </div>
                  <h3>{title || 'Your title will appear here'}</h3>
                  <p>{summary || 'Your summary will appear here.'}</p>
                  <span className="go">Read announcement →</span>
                </div>
              </>
            )}
          </article>
        </section>
      )}

      <label className="editorial-publish">
        <input type="checkbox" name="published" value="1" defaultChecked={Boolean(editing?.published)} />
        Publish on the public site
      </label>

      <div className="editorial-form-actions">
        <button type="submit">Save content</button>
        <Link className="btn ghost" href={config.route}>Cancel</Link>
      </div>
    </form>
  );
}
