import { redirect } from 'next/navigation';
import { login } from '@/app/admin/actions';
import { adminConfigured, getAdmin } from '@/lib/session';

export const dynamic = 'force-dynamic';

export default async function LoginPage({ searchParams }) {
  if (await getAdmin()) redirect('/admin');
  const sp = await searchParams;
  const error = sp?.error === 'locked' ? 'Too many attempts. Try again in 15 minutes.' : sp?.error ? 'Incorrect username or password.' : '';
  return (
    <main className="auth-page">
      <section className="auth" aria-labelledby="admin-login-heading">
        <div className="auth-brand">
          <img src="/assets/tanumanasa-mark.svg" alt="Tanumanasa" width={90} height={90} />
        </div>
        <header className="auth-header">
          <p className="auth-kicker">Admin portal</p>
          <h1 id="admin-login-heading">Welcome back</h1>
          <p className="muted">Sign in to manage the Tanumanasa website</p>
        </header>
        {!adminConfigured() ? (
          <div className="alert err">
                Admin is not configured yet. Set <code>ADMIN_USER</code> and <code>ADMIN_PASSWORD_HASH</code> in your environment
                (run <code>npm run hash-password</code> to create the hash), then restart the server.
          </div>
        ) : (
          <>
                {error && <p className="alert err" role="alert">{error}</p>}
                <form action={login}>
                  <div className="auth-field">
                    <label htmlFor="u">Username</label>
                    <input id="u" name="user" required autoComplete="username" placeholder="Enter your username" />
                  </div>
                  <div className="auth-field">
                    <label htmlFor="p">Password</label>
                    <input id="p" name="password" type="password" required autoComplete="current-password" placeholder="Enter your password" />
                  </div>
                  <button type="submit">Sign in</button>
                </form>
          </>
        )}
      </section>
    </main>
  );
}
