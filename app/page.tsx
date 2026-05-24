"use client"
import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import React from 'react';

export default function Home() {
  const { isSignedIn, isLoaded, user } = useUser();

  return (
    <main style={styles.container}>
      {isLoaded && isSignedIn ? (
        <div style={styles.dashboardContainer}>
          {/* Header/Navbar */}
          <header style={styles.header}>
            <div style={styles.logo}>Testify AI 🚀</div>
            <div style={styles.headerRight}>
              <span style={styles.userEmail}>{user?.primaryEmailAddress?.emailAddress}</span>
              <UserButton />
            </div>
          </header>

          {/* Main Dashboard Content */}
          <div style={styles.content}>
            <div style={styles.dashboardCard}>
              <h2 style={styles.cardHeader}>Welcome back, {user?.firstName || 'User'}!</h2>
              <p style={styles.cardDescription}>Manage your account, settings, and run automated testing scripts from this dashboard.</p>
              
              <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>🪙</div>
                  <div style={styles.statValue}>1,000</div>
                  <div style={styles.statLabel}>Credits Remaining</div>
                </div>
                <div style={styles.statCard}>
                  <div style={styles.statIcon}>🤖</div>
                  <div style={styles.statValue}>Active</div>
                  <div style={styles.statLabel}>Agent Status</div>
                </div>
              </div>

              <button style={styles.actionButton}>Launch Automation Agent</button>
            </div>
          </div>
        </div>
      ) : (
        /* Sign In / Sign Up Card */
        <div style={styles.card}>
          <h1 style={styles.title}>Testify AI</h1>
          <p style={styles.subtitle}>AI-Powered Test Automation Agent</p>
          
          <div style={styles.buttonGroup}>
            <SignInButton mode="modal">
              <button style={styles.primaryButton}>Sign In</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button style={styles.secondaryButton}>Sign Up</button>
            </SignUpButton>
          </div>
        </div>
      )}
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#09090b',
    color: '#fafafa',
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  dashboardContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#18181b',
    borderBottom: '1px solid #27272a',
  },
  logo: {
    fontSize: '1.25rem',
    fontWeight: 800,
    letterSpacing: '-0.025em',
    color: '#fafafa',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  userEmail: {
    fontSize: '0.875rem',
    color: '#a1a1aa',
    fontWeight: 500,
  },
  content: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
  },
  dashboardCard: {
    backgroundColor: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '16px',
    padding: '2.5rem',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
  },
  cardHeader: {
    fontSize: '1.75rem',
    fontWeight: 700,
    color: '#fafafa',
    margin: '0 0 0.5rem 0',
  },
  cardDescription: {
    fontSize: '0.95rem',
    color: '#a1a1aa',
    lineHeight: 1.5,
    margin: '0 0 2rem 0',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  statCard: {
    backgroundColor: '#09090b',
    border: '1px solid #27272a',
    borderRadius: '12px',
    padding: '1.25rem',
    textAlign: 'center',
  },
  statIcon: {
    fontSize: '1.5rem',
    marginBottom: '0.5rem',
  },
  statValue: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#fafafa',
  },
  statLabel: {
    fontSize: '0.75rem',
    color: '#71717a',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginTop: '0.25rem',
  },
  actionButton: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    backgroundColor: '#fafafa',
    color: '#18181b',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'opacity 0.2s',
  },
  card: {
    backgroundColor: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '16px',
    padding: '3rem',
    textAlign: 'center',
    maxWidth: '400px',
    width: '90%',
    margin: 'auto',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 800,
    color: '#fafafa',
    margin: '0 0 0.5rem 0',
    letterSpacing: '-0.025em',
  },
  subtitle: {
    fontSize: '1rem',
    color: '#a1a1aa',
    margin: '0 0 2rem 0',
  },
  buttonGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  primaryButton: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    backgroundColor: '#fafafa',
    color: '#18181b',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '1rem',
  },
  secondaryButton: {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    backgroundColor: 'transparent',
    color: '#fafafa',
    border: '1px solid #27272a',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '1rem',
  },
};
