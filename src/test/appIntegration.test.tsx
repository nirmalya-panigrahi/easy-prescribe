import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('Easy Prescribe Visual Rx -> Language Dropdown -> Single Export -> Archive Flow', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('Blue Pill: renders Easy Prescribe header, single Export PDF button, and nav language dropdown defaulting to English', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('button', { name: /Easy Prescribe/i })).toBeInTheDocument();

    // Only one Export PDF button on the page
    const exportButtons = screen.getAllByRole('button', { name: /Export.*PDF/i });
    expect(exportButtons).toHaveLength(1);

    // Language dropdown in nav defaults to English ('en')
    const langDropdown = screen.getByLabelText(/Prescription Language/i) as HTMLSelectElement;
    expect(langDropdown.value).toBe('en');

    // Switch language to Hindi -> bilingual note appears in Zone 5
    await user.selectOptions(langDropdown, 'hi');
    expect(screen.getByText(/तुरंत अस्पताल \/ इमरजेंसी लौटें/i)).toBeInTheDocument();

    // Switch back to English -> clean English only
    await user.selectOptions(langDropdown, 'en');
    expect(screen.queryByText(/तुरंत अस्पताल \/ इमरजेंसी लौटें/i)).not.toBeInTheDocument();
  });

  it('Blue Pill: entering patient info in Zone 2 saves to encrypted Saved Archive and rejects wrong passphrase', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Open Patient Demographics modal via Edit icon and fill essentials + UHID
    await user.click(screen.getByRole('button', { name: /Edit Patient Demographics/i }));
    const dialog = screen.getByRole('dialog');
    await user.type(within(dialog).getByLabelText(/Patient Name/i), 'Ramesh Verma');
    await user.type(within(dialog).getByLabelText(/^Age$/i), '34');
    await user.click(
      within(dialog).getByRole('button', {
        name: /More Identifiers, Attendant & Bilingual Handout Language/i,
      })
    );
    await user.type(within(dialog).getByLabelText(/UHID \/ OPD Reg No\./i), 'UHID-2026-8419');
    await user.click(within(dialog).getByRole('button', { name: /^Done$/i }));

    // Initialize Saved Archive
    await user.click(screen.getByRole('button', { name: /Saved Archive/i }));
    await user.type(screen.getByLabelText(/Create Workstation Passphrase/i), 'WardPass2026');
    await user.click(screen.getByRole('button', { name: /Create & Unlock Vault/i }));
    await waitFor(() => {
      expect(screen.getByText(/No Archived Encounters Yet/i)).toBeInTheDocument();
    });

    // Return to Visual Rx and save record
    await user.click(screen.getByRole('button', { name: /^Visual Rx$/i }));
    await user.click(screen.getByRole('button', { name: /Save Record/i }));

    await waitFor(() => {
      expect(screen.getByText(/Saved to encrypted archive/i)).toBeInTheDocument();
    });

    // Verify record appears in Saved Archive and wrong passphrase is rejected
    await user.click(screen.getByRole('button', { name: /Saved Archive \(1\)/i }));
    expect(screen.getByText(/Ramesh Verma/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Lock Vault/i }));
    await user.type(screen.getByLabelText(/Enter Archive Passphrase/i), 'WrongPass');
    await user.click(screen.getByRole('button', { name: /Unlock Archive/i }));

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/Incorrect passphrase/i);
    });
  });
});
