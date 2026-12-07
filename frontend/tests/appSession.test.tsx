/** appSession: Component tests for App-level session handling (sign-out when the server session is already gone, reopening a tab after the inactivity window). */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StrictMode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getCurrentUser, logout } from '@/lib/api';

import App from '../design-system/App';
import { mockCurrentUserClient } from '../design-system/storybook/fixtures';

vi.mock('@/lib/api', () => ({
  clearAccessToken: vi.fn(),
  getCurrentUser: vi.fn(),
  logout: vi.fn(),
}));

vi.mock('../design-system/components/ClientDashboard', () => ({
  ClientDashboard: () => <p>Client dashboard</p>,
}));

const REVOKED_SESSION_ERROR = new Error('Request failed: 401 - Session has been revoked');

describe('App session handling', () => {
  beforeEach(() => {
    vi.mocked(getCurrentUser).mockReset();
    vi.mocked(logout).mockReset();
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it('CT-SESSION-01: signs out locally even when the server session is already revoked', async () => {
    const user = userEvent.setup();
    vi.mocked(getCurrentUser).mockResolvedValue(mockCurrentUserClient);
    vi.mocked(logout).mockRejectedValue(REVOKED_SESSION_ERROR);
    render(<App />);

    await user.click(await screen.findByRole('button', { name: 'Sign Out' }));

    // A rejected logout() left unhandled would fail this test as an unhandled rejection.
    expect(await screen.findByRole('button', { name: 'Sign in' })).toBeInTheDocument();
    expect(logout).toHaveBeenCalledTimes(1);
  });

  it('CT-SESSION-02: a tab reopened after the inactivity window stays signed out under Strict Mode', async () => {
    const thirtyOneMinutesAgo = Date.now() - 31 * 60_000;
    window.localStorage.setItem('visatrack.last_activity_at', String(thirtyOneMinutesAgo));
    vi.mocked(getCurrentUser).mockResolvedValue(mockCurrentUserClient);
    vi.mocked(logout).mockRejectedValue(REVOKED_SESSION_ERROR);

    render(
      <StrictMode>
        <App />
      </StrictMode>
    );

    expect(await screen.findByRole('status')).toHaveTextContent('You have been logged out due to inactivity.');
    expect(screen.queryByText('Client dashboard')).not.toBeInTheDocument();
    expect(getCurrentUser).not.toHaveBeenCalled();
  });
});
