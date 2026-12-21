import { getDb } from './db';
import { DEFAULT_RESOURCE_CATEGORIES } from './editorial-options';

export const EDITORIAL_KINDS = {
  blog: { label: 'Resources', route: '/admin/blogs', publicRoute: '/resources', category: 'Blog' },
  news: { label: 'Newsroom', route: '/admin/newsroom', publicRoute: '/newsroom', category: 'Press Releases' },
};

export function editorialDateInput(value) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(value));
  const dateParts = Object.fromEntries(parts.map(({ type, value: part }) => [type, part]));
  return `${dateParts.year}-${dateParts.month}-${dateParts.day}`;
}

export function getResourceCategories({ visibleOnly = false } = {}) {
  const db = getDb();
  const insertCategory = db.prepare(`
    INSERT OR IGNORE INTO resource_categories (name, visible, position)
    VALUES (?, 1, ?)
  `);
  const existing = new Set(db.prepare('SELECT name FROM resource_categories').all().map(({ name }) => name.toLowerCase()));
  let position = db.prepare('SELECT COALESCE(MAX(position), -1) + 1 AS next FROM resource_categories').get().next;

  for (const [index, category] of DEFAULT_RESOURCE_CATEGORIES.entries()) {
    if (!existing.has(category.toLowerCase())) {
      insertCategory.run(category, position);
      existing.add(category.toLowerCase());
      position += 1;
    }
  }
  const legacyCategories = db.prepare("SELECT DISTINCT category FROM editorial_content WHERE kind = 'blog'").all();
  for (const { category } of legacyCategories) {
    if (!existing.has(category.toLowerCase())) {
      insertCategory.run(category, position);
      existing.add(category.toLowerCase());
      position += 1;
    }
  }

  return db.prepare(`
    SELECT id, name, visible, position
    FROM resource_categories
    ${visibleOnly ? 'WHERE visible = 1' : ''}
    ORDER BY position, id
  `).all();
}

export function getEditorialEntries(kind) {
  return getDb()
    .prepare('SELECT * FROM editorial_content WHERE kind = ? ORDER BY updated_at DESC, id DESC')
    .all(kind);
}

export function getPublishedEditorialEntries(kind) {
  return getDb()
    .prepare('SELECT * FROM editorial_content WHERE kind = ? AND published = 1 ORDER BY published_at DESC, id DESC')
    .all(kind);
}

export function getPublishedEditorialEntry(kind, slug) {
  return getDb()
    .prepare('SELECT * FROM editorial_content WHERE kind = ? AND slug = ? AND published = 1')
    .get(kind, slug);
}

function editorialCard(entry, kind) {
  const config = EDITORIAL_KINDS[kind];
  return {
    cat: entry.category,
    date: new Date(entry.published_at || entry.updated_at).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    }),
    title: entry.title,
    blurb: entry.summary,
    image: entry.image_filename ? `/api/editorial-images/${encodeURIComponent(entry.image_filename)}` : null,
    url: `${config.publicRoute}/${entry.slug}`,
    cta: kind === 'blog' ? 'Read article' : 'Read announcement',
  };
}

export function editorialCards(kind) {
  if (!Object.hasOwn(EDITORIAL_KINDS, kind)) throw new Error(`Unknown editorial content kind: ${kind}`);
  return getPublishedEditorialEntries(kind).map((entry) => editorialCard(entry, kind));
}

export function relatedEditorialCards(kind, currentEntry, limit = 3) {
  if (!Object.hasOwn(EDITORIAL_KINDS, kind)) throw new Error(`Unknown editorial content kind: ${kind}`);
  const candidates = getPublishedEditorialEntries(kind).filter((entry) => entry.id !== currentEntry.id);
  const related = candidates.filter((entry) => entry.category.toLowerCase() === currentEntry.category.toLowerCase());
  const remaining = candidates.filter((entry) => entry.category.toLowerCase() !== currentEntry.category.toLowerCase());
  return [...related, ...remaining].slice(0, limit).map((entry) => editorialCard(entry, kind));
}
