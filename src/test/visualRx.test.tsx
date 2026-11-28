import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('Visual Prescription Page, Section Modals & Edit/Delete Controls', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('Blue Pill: lands on Visual Rx without zone name labels and no modal open initially', () => {
    render(<App />);
    expect(screen.getByRole('article', { name: /Visual Prescription Pad/i })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByText(/Zone \d/i)).not.toBeInTheDocument();
  });

  it('Blue Pill: clicking a section Edit icon opens modal with essentials first and collapsed customizations', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Click Edit icon for Patient Demographics
    await user.click(screen.getByRole('button', { name: /Edit Patient Demographics/i }));

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Patient Strip & Chief Concern/i)).toBeInTheDocument();
    expect(within(dialog).queryByText(/Zone \d/i)).not.toBeInTheDocument();

    // Essentials are immediately visible
    const nameInput = within(dialog).getByLabelText(/Patient Name/i);
    await user.type(nameInput, 'Ma. Teresa');

    // Collapsible customization box starts collapsed (aria-expanded=false)
    const collapseTrigger = within(dialog).getByRole('button', {
      name: /More Identifiers, Attendant & Bilingual Handout Language/i,
    });
    expect(collapseTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(within(dialog).queryByLabelText(/UHID \/ OPD Reg No\./i)).not.toBeInTheDocument();

    // Expand collapsible box to access UHID & regional language
    await user.click(collapseTrigger);
    expect(collapseTrigger).toHaveAttribute('aria-expanded', 'true');
    await user.type(within(dialog).getByLabelText(/UHID \/ OPD Reg No\./i), 'UHID-2026-56F');

    // Close modal via Done
    await user.click(within(dialog).getByRole('button', { name: /^Done$/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Ma. Teresa')).toBeInTheDocument();
  });

  it('Blue Pill: Exam Findings & Diagnostic Options modals reveal essentials and expand customizations', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Open Physical Exam Findings via Edit icon
    await user.click(screen.getByRole('button', { name: /Edit Physical Exam Findings/i }));
    let dialog = screen.getByRole('dialog');
    expect(within(dialog).getByLabelText(/Primary Clinical Impression/i)).toBeInTheDocument();

    const sketchToggle = within(dialog).getByRole('button', {
      name: /Customize Anatomical Diagram & Freehand Sketch/i,
    });
    expect(sketchToggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(sketchToggle);
    expect(within(dialog).getByLabelText(/Anatomical Diagram Template/i)).toBeInTheDocument();

    // Step to Diagnostic & Treatment Options via Next button
    await user.click(
      within(dialog).getByRole('button', { name: /Next: Diagnostic & Treatment Options/i })
    );
    dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Diagnostic \/ Treatment Options/i)).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: /Add Option/i }));
    await user.click(within(dialog).getByRole('button', { name: /^Done$/i }));

    expect(screen.getByText(/3\. Diagnostic \/ Treatment Option/i)).toBeInTheDocument();
  });

  it('Blue Pill: Delete icon hides a section and Restore button brings it back', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText(/Options for Further Diagnostic Tests/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Delete Diagnostic Options/i }));

    expect(screen.queryByText(/Options for Further Diagnostic Tests/i)).not.toBeInTheDocument();
    const restoreBtn = screen.getByRole('button', { name: /Restore \(1\)/i });
    expect(restoreBtn).toBeInTheDocument();

    await user.click(restoreBtn);
    expect(screen.getByText(/Options for Further Diagnostic Tests/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Restore/i })).not.toBeInTheDocument();
  });

  it('Blue Pill: switches Visual Rx presets cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(
      screen.getByLabelText(/Visual Prescription Preset/i),
      'acs_chest_pain'
    );

    expect(screen.getByText(/Acute Chest Pain — Rule Out ACS/i)).toBeInTheDocument();
    expect(screen.getByText(/1\. Stat 12-Lead ECG \+ Serial Troponin I/i)).toBeInTheDocument();
  });

  it('Red Pill: handles removing all exam findings and empty patient name safely', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Edit Physical Exam Findings/i }));
    const dialog = screen.getByRole('dialog');
    const removeButtons = within(dialog).getAllByRole('button', { name: /Remove finding/i });
    for (const btn of removeButtons) {
      await user.click(btn);
    }
    await user.click(within(dialog).getByRole('button', { name: /^Done$/i }));

    expect(screen.getByText('Enter Patient Name')).toBeInTheDocument();
  });
});
