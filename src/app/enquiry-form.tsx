'use client';

import type { FormEvent } from 'react';

interface ServiceOption {
  id: string;
  title: string;
}

interface EnquiryFormProps {
  whatsappNumber: string;
  services: ServiceOption[];
}

export function EnquiryForm({ whatsappNumber, services }: EnquiryFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const location = String(data.get('location') ?? '').trim();
    const serviceId = String(data.get('service') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const serviceTitle = services.find((s) => s.id === serviceId)?.title ?? serviceId;

    const lines = [
      'Hello Asia Power Pest Control,',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Location: ${location}`,
      `Service: ${serviceTitle}`,
      ...(message ? [`Message: ${message}`] : []),
    ];

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form className="enquiry" aria-labelledby="enquiry-heading" aria-describedby="enquiry-status" onSubmit={handleSubmit}>
      <h3 id="enquiry-heading">Send an enquiry</h3>
      <p id="enquiry-status">Fill in your details to send your enquiry directly on WhatsApp.</p>
      <fieldset>
        <legend className="sr-only">Enquiry details</legend>
        <div className="fields">
          <label>Full name<input name="name" autoComplete="name" required /></label>
          <label>Phone number<input type="tel" name="phone" autoComplete="tel" required /></label>
          <label>Location<input name="location" autoComplete="address-level2" required /></label>
          <label>
            Required service
            <select name="service" defaultValue="" required>
              <option value="" disabled>Select a service</option>
              {services.map(({ id, title }) => (
                <option value={id} key={id}>{title}</option>
              ))}
            </select>
          </label>
          <label className="message">Message<textarea name="message" rows={4} /></label>
        </div>
        <button type="submit" className="button primary">
          Send on WhatsApp{' '}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h15m-6-6 6 6-6 6" />
          </svg>
        </button>
      </fieldset>
    </form>
  );
}
