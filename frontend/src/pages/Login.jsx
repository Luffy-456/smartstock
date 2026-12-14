import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  AlertCircle,
  ArrowRight,
  Boxes,
  Leaf,
  Lock,
  Package,
  Sparkles,
  TrendingUp,
  User,
} from 'lucide-react';

const demoAccounts = [
  { label: 'Admin', username: 'demo_admin' },
  { label: 'Warehouse', username: 'demo_wh_manager' },
  { label: 'Store team', username: 'demo_store_associate' },
];

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleFillDemo = (account) => {
    setUsername(account);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(username, password);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.message);
    }
  };

  return (
    <main className="login-shell grid min-h-screen place-items-center px-4 py-6 sm:px-8">
      <div className="login-layout grid w-full max-w-6xl overflow-hidden">
        <section className="login-story relative flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <div className="login-grain" aria-hidden="true" />
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="login-brand-mark"><Boxes size={21} /></span>
              <span className="login-brand-name">Stock<span>Smart</span></span>
            </div>
            <span className="login-live-tag"><span className="live-dot" /> LIVE SYSTEM</span>
          </div>

          <div className="relative z-10 my-14 max-w-xl lg:my-0">
            <p className="login-overline"><Leaf size={14} /> STOCK, IN BETTER BALANCE</p>
            <h1 className="login-headline">
              See every shelf.
              <br />
              <span>Move with confidence.</span>
            </h1>
            <p className="login-intro">
              One calm workspace for your catalog, stock movement, orders, and the people behind it all.
            </p>
          </div>

          <div className="relative z-10 login-story-bottom">
            <div className="login-insight-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="login-card-label">NETWORK SNAPSHOT</span>
                  <p className="mb-0 mt-2 text-sm text-white/75">A clearer view from warehouse to storefront.</p>
                </div>
                <span className="login-insight-icon"><TrendingUp size={18} /></span>
              </div>
              <div className="login-insight-stats">
                <div><strong>01</strong><span>shared catalog</span></div>
                <div><strong>24/7</strong><span>stock visibility</span></div>
                <div><strong>Less</strong><span>manual chasing</span></div>
              </div>
            </div>
            <p className="login-footnote">Designed for the people keeping things moving.</p>
          </div>
        </section>

        <section className="login-form-panel flex items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-md">
            <div className="login-form-heading">
              <span className="login-form-icon"><Package size={18} /></span>
              <span className="login-overline">YOUR WORKSPACE</span>
            </div>
            <h2 className="login-form-title">Welcome back.</h2>
            <p className="login-form-copy">Sign in to pick up where your team left off.</p>

            {error && (
              <div className="alert alert-modern alert-modern-danger mb-4" role="alert">
                <AlertCircle size={18} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="form-label" htmlFor="username">Username</label>
                <div className="login-input-wrap">
                  <User size={17} aria-hidden="true" />
                  <input
                    id="username"
                    autoComplete="username"
                    className="form-control"
                    type="text"
                    placeholder="Your workspace username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="form-label mb-0" htmlFor="password">Password</label>
                  <span className="login-secure-note"><Lock size={12} /> Secure access</span>
                </div>
                <div className="login-input-wrap">
                  <Lock size={17} aria-hidden="true" />
                  <input
                    id="password"
                    autoComplete="current-password"
                    className="form-control"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button className="login-submit group flex w-full items-center justify-center gap-3" type="submit" disabled={loading}>
                <span>{loading ? 'Connecting to workspace…' : 'Enter workspace'}</span>
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>

            <div className="login-demo">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles size={14} />
                <span>Local demo access</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {demoAccounts.map((account) => (
                  <button
                    className="login-demo-button"
                    key={account.username}
                    onClick={() => handleFillDemo(account.username)}
                    type="button"
                  >
                    {account.label}
                  </button>
                ))}
              </div>
              <p className="login-demo-hint">Choose a role, then enter your configured demo password.</p>
            </div>

            <div className="login-form-footer flex items-center justify-between gap-3">
              <span>StockSmart · Retail operations</span>
              <span className="flex items-center gap-1"><Leaf size={13} /> Built for steady growth</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
