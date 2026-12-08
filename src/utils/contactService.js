/**
 * Configurable Contact Form Service
 *
 * Supports real message delivery via:
 * - "endpoint" / "formspree": POST JSON to VITE_CONTACT_ENDPOINT
 * - "web3forms": POST JSON to https://api.web3forms.com/submit with VITE_WEB3FORMS_ACCESS_KEY
 * - "emailjs": POST JSON to EmailJS REST API with VITE_EMAILJS_* keys
 *
 * Intentionally refuses to simulate fake success when no live service is configured.
 */

export function getContactConfig() {
  const env = import.meta.env || {};
  const rawProvider = (env.VITE_CONTACT_PROVIDER || '').trim().toLowerCase();
  const endpoint = (env.VITE_CONTACT_ENDPOINT || '').trim();
  const web3formsKey = (env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
  const emailjsServiceId = (env.VITE_EMAILJS_SERVICE_ID || '').trim();
  const emailjsTemplateId = (env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
  const emailjsPublicKey = (env.VITE_EMAILJS_PUBLIC_KEY || '').trim();

  let provider = rawProvider;
  if (!provider) {
    if (endpoint) provider = 'endpoint';
    else if (web3formsKey) provider = 'web3forms';
    else if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) provider = 'emailjs';
  }

  const isConfigured =
    ((provider === 'endpoint' || provider === 'formspree') && Boolean(endpoint)) ||
    (provider === 'web3forms' && Boolean(web3formsKey)) ||
    (provider === 'emailjs' &&
      Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey));

  return {
    provider,
    isConfigured,
    endpoint,
    web3formsKey,
    emailjsServiceId,
    emailjsTemplateId,
    emailjsPublicKey,
  };
}

/**
 * Send contact message to the configured live backend or email service.
 * @param {{ name: string, email: string, subject: string, message: string }} payload
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<{ ok: boolean, message: string }>}
 */
export async function submitContactMessage(payload, options = {}) {
  const config = getContactConfig();

  if (!config.isConfigured) {
    throw new Error(
      'Contact delivery service is not configured yet. Set VITE_CONTACT_ENDPOINT, VITE_WEB3FORMS_ACCESS_KEY, or EmailJS keys in your .env file, or reach out directly via email.'
    );
  }

  const sanitized = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  };

  if (config.provider === 'endpoint' || config.provider === 'formspree') {
    const response = await fetch(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(sanitized),
      signal: options.signal,
    });

    if (!response.ok) {
      const data = await response.json().catch(() => null);
      throw new Error(
        data?.error || data?.message || `Submission failed with status ${response.status}.`
      );
    }

    return {
      ok: true,
      message: 'Your message has been delivered. Vishnu will get back to you soon.',
    };
  }

  if (config.provider === 'web3forms') {
  const response = await fetch(
    'https://api.web3forms.com/submit',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: config.web3formsKey,
        from_name: 'Vishnu Portfolio',
        name: sanitized.name,
        email: sanitized.email,
        subject: `[Portfolio] ${sanitized.subject}`,
        message: sanitized.message,
      }),
      signal: options.signal,
    }
  );

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.message || 'Unable to send message via Web3Forms.'
    );
  }

  return {
    ok: true,
    message: 'Your message has been sent successfully. Thank you for reaching out!',
  };
}

  if (config.provider === 'emailjs') {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: config.emailjsServiceId,
        template_id: config.emailjsTemplateId,
        user_id: config.emailjsPublicKey,
        template_params: {
          from_name: sanitized.name,
          from_email: sanitized.email,
          subject: sanitized.subject,
          message: sanitized.message,
        },
      }),
      signal: options.signal,
    });

    if (!response.ok) {
      const text = await response.text().catch(() => '');
      throw new Error(text || 'Unable to deliver message via EmailJS.');
    }

    return {
      ok: true,
      message: 'Your message has been delivered via EmailJS. Thank you!',
    };
  }

  throw new Error(`Unsupported contact provider "${config.provider}".`);
}
