import Link from 'next/link';
import { FiEdit2, FiExternalLink, FiEye, FiEyeOff, FiFileText, FiTrash2 } from 'react-icons/fi';
import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/session';
import { getDb } from '@/lib/db';
import { EDITORIAL_KINDS, editorialDateInput, getEditorialEntries, getResourceCategories } from '@/lib/editorial';
import { EDITORIAL_TITLE_WORD_LIMIT } from '@/lib/editorial-validation';
import AdminNav, { fmtDate } from './AdminNav';
import ConfirmSubmitButton from './ConfirmSubmitButton';
import EditorialForm from './EditorialForm';
import { createResourceCategory, deleteEditorialContent, saveResourceCategoryVisibility, setEditorialPublished } from './actions';

const errorMessages = {
  invalid: 'Please complete every field and use a URL-safe slug.',
  slug: 'That slug is already in use for this section.',
  'not-found': 'The content entry could not be found.',
  image: 'Choose a JPEG, PNG, or WebP image smaller than 5 MB.',
  title: `Titles can contain no more than ${EDITORIAL_TITLE_WORD_LIMIT} words.`,
  category: 'Choose a category from the list.',
  'category-invalid': 'Enter a category name.',
  'category-exists': 'That category already exists.',
  'category-reserved': '"All" is reserved for the all-cards filter.',
};

export default async function EditorialManager({ kind, searchParams }) {
  if (!(await getAdmin())) redirect('/admin/login');
  const config = EDITORIAL_KINDS[kind];
  if (!config) throw new Error(`Unknown editorial content kind: ${kind}`);

  const sp = (await searchParams) || {};
  const db = getDb();
  const entries = getEditorialEntries(kind);
  const editingId = Number(sp.edit) || 0;
  const editing = editingId
    ? db.prepare('SELECT * FROM editorial_content WHERE id = ? AND kind = ?').get(editingId, kind)
    : null;
  const enquiries = db.prepare('SELECT COUNT(*) AS n FROM enquiries').get().n;
  const subscribers = db.prepare("SELECT COUNT(*) AS n FROM subscribers WHERE status = 'active'").get().n;
  const active = kind === 'blog' ? 'blogs' : 'newsroom';
  const resourceCategories = kind === 'blog' ? getResourceCategories() : [];
  const showForm = sp.new === '1' || Boolean(editingId);

  return (
    <>
      <AdminNav active={active} enquiries={enquiries} subscribers={subscribers} />
      <main>
        {sp.saved && <p className="alert ok">Content saved.</p>}
        {sp.categoriesSaved && <p className="alert ok">Category visibility saved.</p>}
        {sp.categoryAdded && <p className="alert ok">Category added. It is now available when creating a post.</p>}
        {sp.categoryError && <p className="alert err" role="alert">{errorMessages[`category-${sp.categoryError}`] || 'Unable to save that category.'}</p>}
        {sp.removed && <p className="alert ok">Content deleted.</p>}
        {sp.error && !showForm && <p className="alert err" role="alert">{errorMessages[sp.error] || 'Unable to complete that action.'}</p>}
        <div className="editorial-heading">
          <div>
            <h1>{config.label}</h1>
            <p className="muted">Create, edit and publish content on the public {kind === 'blog' ? 'Resources' : 'Newsroom'} page.</p>
          </div>
          <Link className="btn" href={`${config.route}?new=1`} scroll={false}>+ New {kind === 'blog' ? 'blog post' : 'news item'}</Link>
        </div>

        {kind === 'blog' && (
          <section className="card editorial-category-manager">
            <header>
              <h2>Resource categories</h2>
              <p className="muted">Create categories for posts and choose which category buttons appear on the public Resources page.</p>
            </header>
            <form className="editorial-category-visibility" action={saveResourceCategoryVisibility}>
              <div className="editorial-category-list">
                {resourceCategories.map((category) => (
                  <label key={category.id}>
                    <input type="checkbox" name={`visible-${category.id}`} value="1" defaultChecked={Boolean(category.visible)} />
                    {category.name}
                  </label>
                ))}
              </div>
              <button type="submit">Save visibility</button>
            </form>
            <form className="editorial-category-create" action={createResourceCategory}>
              <label htmlFor="new-resource-category">Create a category</label>
              <div>
                <input id="new-resource-category" name="name" required maxLength={60} placeholder="Category name" />
                <button type="submit">Add category</button>
              </div>
            </form>
          </section>
        )}

        {entries.length ? (
          <div className="tablewrap editorial-tablewrap">
            <table className="editorial-table">
              <thead><tr><th>Title</th><th>Status</th><th>Updated</th><th>Actions</th></tr></thead>
              <tbody>
                {entries.map((entry) => {
                  const publicPath = `/${kind === 'blog' ? 'resources' : 'newsroom'}/${entry.slug}`;
                  return (
                    <tr key={entry.id}>
                      <td>
                        <div className="editorial-title-cell">
                          <span className="editorial-entry-icon"><FiFileText aria-hidden="true" /></span>
                          <span className="editorial-title-copy">
                            <b>{entry.title}</b>
                            {entry.published
                              ? <Link className="editorial-slug" href={publicPath} target="_blank" rel="noopener noreferrer">{publicPath}<FiExternalLink aria-hidden="true" /></Link>
                              : <span className="editorial-slug">{publicPath}</span>}
                          </span>
                        </div>
                      </td>
                      <td data-label="Status">
                        <span className={`editorial-status ${entry.published ? 'is-published' : 'is-draft'}`}>
                          <span className="editorial-status-dot" />{entry.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td data-label="Updated"><time dateTime={entry.updated_at}>{fmtDate(entry.updated_at)}</time></td>
                      <td data-label="Actions">
                        <div className="editorial-actions">
                          <Link className="editorial-action editorial-action-edit" href={`${config.route}?edit=${entry.id}`} scroll={false} aria-label={`Edit ${entry.title}`} title="Edit">
                            <FiEdit2 aria-hidden="true" /><span>Edit</span>
                          </Link>
                          <form action={setEditorialPublished}>
                            <input type="hidden" name="id" value={entry.id} />
                            <input type="hidden" name="kind" value={kind} />
                            <input type="hidden" name="published" value={entry.published ? '0' : '1'} />
                            <button
                              className={`editorial-action editorial-action-toggle ${entry.published ? '' : 'is-publish'}`}
                              type="submit"
                              aria-label={`${entry.published ? 'Unpublish' : 'Publish'} ${entry.title}`}
                              title={entry.published ? 'Unpublish' : 'Publish'}
                            >
                              {entry.published ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
                              <span>{entry.published ? 'Unpublish' : 'Publish'}</span>
                            </button>
                          </form>
                          <form action={deleteEditorialContent}>
                            <input type="hidden" name="id" value={entry.id} />
                            <input type="hidden" name="kind" value={kind} />
                            <ConfirmSubmitButton
                              className="editorial-action editorial-action-delete"
                              ariaLabel={`Delete ${entry.title}`}
                              confirmMessage={`Delete "${entry.title}"? This action cannot be undone.`}
                            >
                              <FiTrash2 aria-hidden="true" /><span>Delete</span>
                            </ConfirmSubmitButton>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <section className="editorial-empty">
            <div className="editorial-empty-icon"><FiFileText aria-hidden="true" /></div>
            <p className="editorial-empty-label">CONTENT LIBRARY</p>
            <h2>No {kind === 'blog' ? 'blog posts' : 'news items'} yet</h2>
            <p className="editorial-empty-copy">Add a title, summary, and article body to get started. Drafts stay private until you publish.</p>
            <Link className="btn" href={`${config.route}?new=1`} scroll={false}>+ Create your first {kind === 'blog' ? 'blog post' : 'news item'}</Link>
            <p className="editorial-empty-note">Existing curated cards remain visible on the public page.</p>
          </section>
        )}
      </main>
      {showForm && (
        <div className="editorial-modal-backdrop">
          <section className="card editorial-modal" role="dialog" aria-modal="true" aria-labelledby="editorial-modal-title">
            <div className="editorial-modal-heading">
              <h2 id="editorial-modal-title">{editing ? 'Edit content' : `New ${kind === 'blog' ? 'blog post' : 'news item'}`}</h2>
              <Link className="editorial-modal-close" href={config.route} aria-label="Close dialog">×</Link>
            </div>
            {sp.error && <p className="alert err" role="alert">{errorMessages[sp.error] || 'Unable to complete that action.'}</p>}
            {editingId > 0 && !editing && <p className="alert err">This entry was not found.</p>}
            <EditorialForm
              kind={kind}
              config={config}
              editing={editing}
              initialPublishDate={editorialDateInput(editing?.published_at || new Date())}
              resourceCategories={resourceCategories}
            />
          </section>
        </div>
      )}
    </>
  );
}
