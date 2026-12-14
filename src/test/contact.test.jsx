import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import emailjs from '@emailjs/browser';
import Contact from '../sections/Contact';

vi.mock('@emailjs/browser', () => ({
  default: {
    sendForm: vi.fn(),
  },
}));

describe('Contact section', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders GitHub and LinkedIn social links without Semantic Scholar and copies email', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<Contact />);
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/Bhagat2678'
    );
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /semantic scholar/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /copy email/i }));
    expect(writeText).toHaveBeenCalledWith('bhagatks2678@gmail.com');
  });

  it('shows graceful fallback with direct mailto link when EmailJS env vars are missing', async () => {
    const user = userEvent.setup();
    render(<Contact emailConfig={{ serviceId: '', templateId: '', publicKey: '' }} />);

    await user.type(screen.getByLabelText(/name/i), 'Ada');
    await user.type(screen.getByLabelText(/^email$/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Hello!');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(emailjs.sendForm).not.toHaveBeenCalled();
    expect(screen.getByRole('link', { name: /email directly/i })).toHaveAttribute(
      'href',
      'mailto:bhagatks2678@gmail.com'
    );
  });

  it('submits through EmailJS and renders success feedback', async () => {
    const user = userEvent.setup();
    const cfg = { serviceId: 'svc', templateId: 'tpl', publicKey: 'key' };
    emailjs.sendForm.mockResolvedValueOnce({ status: 200 });

    render(<Contact emailConfig={cfg} />);
    await user.type(screen.getByLabelText(/name/i), 'Ada');
    await user.type(screen.getByLabelText(/^email$/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Great work!');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    expect(await screen.findByText(/message sent/i)).toBeInTheDocument();
  });

  it('renders error alert when EmailJS delivery fails', async () => {
    const user = userEvent.setup();
    const cfg = { serviceId: 'svc', templateId: 'tpl', publicKey: 'key' };
    emailjs.sendForm.mockRejectedValueOnce(new Error('Network error'));

    render(<Contact emailConfig={cfg} />);
    await user.type(screen.getByLabelText(/name/i), 'Ada');
    await user.type(screen.getByLabelText(/^email$/i), 'ada@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Retry');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/delivery failed/i);
  });
});
