'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { WatchlistManager } from '../../components/WatchlistManager';
import { DailyDigestPreview } from '../../components/DailyDigestPreview';
import { AuthModal } from '../../components/AuthModal';
import { supabase } from '../../lib/db/supabase';
import {
  Cpu,
  Bell,
  Sparkles,
  ShieldCheck,
  LogIn,
  LogOut,
  ArrowLeft,
  ExternalLink
} from 'lucide-react';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'watchlist' | 'digest'>('watchlist');
  const [user, setUser] = useState<any>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsAuthLoading(false);
    }).catch(() => {
      setIsAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <main id="main-content" className="dashboard-layout" role="main">
      {/* Top Header Navigation */}
      <header className="dashboard-header" role="banner">
        <nav aria-label="Breadcrumb navigation" className="dashboard-brand-group">
          <Link
            href="/"
            aria-label="Return to RigScouter AI home page"
            className="dashboard-back-link"
          >
            <ArrowLeft className="dashboard-icon-xs" />
            <span>Home</span>
          </Link>

          <Link href="/" aria-label="RigScouter AI Home" className="dashboard-brand-link">
            <div className="dashboard-brand-badge">
              <Cpu className="dashboard-icon-white" />
            </div>
            <span className="dashboard-brand-text">
              RigScouter<span className="dashboard-brand-cyan">-AI</span>
            </span>
          </Link>
        </nav>

        <nav aria-label="Application routes" className="dashboard-route-nav">
          <Link href="/deal-scoring" className="dashboard-route-link">
            Scoring Engine
          </Link>
          <Link href="/methodology" className="dashboard-route-link">
            Data Pipeline
          </Link>
          <Link href="/features" className="dashboard-route-link">
            Features
          </Link>
        </nav>

        <div className="dashboard-actions-group">
          <div className="dashboard-status-chip">
            <ShieldCheck className="dashboard-icon-cyan" />
            <span>RLS Security: <strong className="dashboard-status-active">Active</strong></span>
          </div>

          {user ? (
            <div className="dashboard-user-card">
              <div className="dashboard-user-avatar">
                {user.email?.[0].toUpperCase() || 'U'}
              </div>
              <span className="dashboard-user-email">{user.email}</span>
              <button
                onClick={handleSignOut}
                title="Sign Out"
                aria-label="Sign out of account"
                className="dashboard-signout-btn"
              >
                <LogOut className="dashboard-icon-xs" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              aria-label="Sign in or register an account"
              className="dashboard-auth-btn"
            >
              <LogIn className="dashboard-icon-sm" />
              <span>Sign In / Register</span>
            </button>
          )}
        </div>
      </header>

      {/* Compact Single-Row Workspace Header & View Switcher */}
      <section className="dashboard-compact-bar" aria-labelledby="dashboard-title">
        <div>
          <h1 id="dashboard-title" className="dashboard-intro-title">
            Hardware Watchlist &amp; Price Intelligence Workspace
          </h1>
          <p className="dashboard-intro-lead">
            Autonomous multi-retailer pricing pipeline monitoring live Amazon and eBay offers, historical all-time-low benchmarks, and automated morning briefings.
          </p>
        </div>

        <nav role="tablist" aria-label="Dashboard views navigation" className="dashboard-tab-nav">
          <ul className="dashboard-tab-bar" role="presentation">
            {[
              { id: 'watchlist', label: 'Watchlist Tracker', icon: Bell, panelId: 'panel-watchlist' },
              { id: 'digest', label: 'Daily Digest', icon: Sparkles, isAI: true, panelId: 'panel-digest' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id} role="presentation">
                  <button
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={tab.panelId}
                    tabIndex={isActive ? 0 : -1}
                    data-state={isActive ? 'active' : 'inactive'}
                    onClick={() => setActiveTab(tab.id as any)}
                    className="dashboard-tab-btn"
                  >
                    {isActive && <div className="dashboard-tab-glow" />}
                    <Icon className={tab.isAI && !isActive ? 'dashboard-tab-icon-ai' : 'dashboard-tab-icon'} />
                    <span className="dashboard-tab-label">{tab.label}</span>
                    {tab.isAI && (
                      <span className="dashboard-ai-badge">
                        AI
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>

      {/* Dynamic Tab Panels */}
      <section
        id="panel-watchlist"
        role="tabpanel"
        aria-labelledby="tab-watchlist"
        tabIndex={0}
        hidden={activeTab !== 'watchlist'}
      >
        {activeTab === 'watchlist' && (
          <WatchlistManager user={user} isAuthLoading={isAuthLoading} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
      </section>

      <section
        id="panel-digest"
        role="tabpanel"
        aria-labelledby="tab-digest"
        tabIndex={0}
        hidden={activeTab !== 'digest'}
      >
        {activeTab === 'digest' && (
          <DailyDigestPreview user={user} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
      </section>

      {/* Collapsible 1-Line Architecture & Metric Reference Drawer (Closed by Default) */}
      <details className="dashboard-ref-drawer">
        <summary className="dashboard-ref-summary">
          <span>Platform Architecture, Algorithmic Deal Scoring Reference &amp; Metric Glossary</span>
          <span>Expand Reference</span>
        </summary>
        <div className="dashboard-ref-body">
          <div className="dashboard-ref-grid">
            <article className="dashboard-ref-card">
              <h2 className="dashboard-ref-card-title">Continuous Multi-Retailer Scraping</h2>
              <p className="dashboard-ref-card-text">
                Autonomous workers poll Amazon All-Offers-Display (AOD) seller listings and eBay Browse API endpoints around the clock. Candidate listings are evaluated semantically by LLM analysis to verify exact model, capacity, form factor, and standalone condition.
              </p>
              <Link href="/methodology" className="dashboard-ref-link">
                <span>Explore scraping pipeline</span>
                <ExternalLink className="dashboard-icon-xs" />
              </Link>
            </article>

            <article className="dashboard-ref-card">
              <h2 className="dashboard-ref-card-title">0–100 Algorithmic Deal Scoring</h2>
              <p className="dashboard-ref-card-text">
                Every live offer is benchmarked against historical 90-day all-time-low records, cross-retailer price spreads, and manufacturer MSRP baselines to compute an objective 0 to 100 deal score index for custom desktop builders.
              </p>
              <Link href="/deal-scoring" className="dashboard-ref-link">
                <span>Review scoring formula</span>
                <ExternalLink className="dashboard-icon-xs" />
              </Link>
            </article>

            <article className="dashboard-ref-card">
              <h2 className="dashboard-ref-card-title">Multi-Channel Alert Dispatch</h2>
              <p className="dashboard-ref-card-text">
                When a tracked GPU, CPU, motherboard, memory kit, or NVMe SSD drops below your target price threshold, instant notifications trigger via Discord Webhooks alongside scheduled 08:00 UTC executive market briefings.
              </p>
              <Link href="/features" className="dashboard-ref-link">
                <span>Inspect alert webhooks</span>
                <ExternalLink className="dashboard-icon-xs" />
              </Link>
            </article>
          </div>

          <dl className="dashboard-glossary-grid">
            <div className="dashboard-glossary-item">
              <dt className="dashboard-glossary-term">All-Time Low (ATL)</dt>
              <dd className="dashboard-glossary-def">The lowest verified in-stock checkout price recorded for a component across any tracked retailer.</dd>
            </div>
            <div className="dashboard-glossary-item">
              <dt className="dashboard-glossary-term">Deal Score Index</dt>
              <dd className="dashboard-glossary-def">Multi-factor rating from 0 to 100 measuring market arbitrage, historical volatility, and MSRP discount.</dd>
            </div>
            <div className="dashboard-glossary-item">
              <dt className="dashboard-glossary-term">Historical Deltas</dt>
              <dd className="dashboard-glossary-def">Rolling 24-hour, 7-day, and 30-day price movement trajectories isolating genuine discounts from artificial markups.</dd>
            </div>
            <div className="dashboard-glossary-item">
              <dt className="dashboard-glossary-term">Row-Level Security</dt>
              <dd className="dashboard-glossary-def">Database-enforced Supabase RLS policies isolating custom watchlists and alert thresholds to authenticated owners.</dd>
            </div>
          </dl>
        </div>
      </details>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(loggedUser) => setUser(loggedUser)}
      />

      {/* Compact Semantic Footer */}
      <footer className="dashboard-footer" role="contentinfo">
        <div className="dashboard-footer-brand">
          <Sparkles className="dashboard-icon-cyan" />
          <span>RigScouter AI &bull; Autonomous PC Hardware Intelligence Engine &copy; {new Date().getFullYear()}</span>
        </div>
        <nav aria-label="Footer documentation and legal navigation" className="dashboard-footer-nav">
          <Link href="/" className="dashboard-footer-link">Home</Link>
          <Link href="/features" className="dashboard-footer-link">Features</Link>
          <Link href="/deal-scoring" className="dashboard-footer-link">Deal Scoring</Link>
          <Link href="/methodology" className="dashboard-footer-link">Methodology</Link>
          <Link href="/privacy" className="dashboard-footer-link">Privacy</Link>
          <Link href="/terms" className="dashboard-footer-link">Terms</Link>
          <Link href="/sitemap.xml" className="dashboard-footer-link">Sitemap</Link>
        </nav>
      </footer>
    </main>
  );
}
