const DEFAULT_API_BASE = 'https://iti-backend-3a55.onrender.com/api/v1';

export interface PublicLeadPayload {
  candidateName: string;
  mobile: string;
  email?: string;
  interestedTrade?: string;
  guardianName?: string;
  motherName?: string;
  qualification?: string;
  cityOrVillage?: string;
  address?: string;
  message?: string;
  source?: 'WEBSITE_FORM' | 'CONTACT_FORM';
  customFields?: Record<string, string | number | boolean | string[]>;
  metadata?: {
    pageUrl?: string;
    referrer?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
  };
}

function getApiConfig() {
  const baseUrl = (
    import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE
  ).replace(/\/+$/, '');
  const apiKey = (import.meta.env.VITE_WEBSITE_API_KEY || '').trim();
  return { baseUrl, apiKey };
}

export async function getSiteConfig() {
  const { baseUrl, apiKey } = getApiConfig();
  if (!apiKey) {
    throw new Error('Website API key is not configured (VITE_WEBSITE_API_KEY).');
  }
  const res = await fetch(`${baseUrl}/inquiries/public/site`, {
    headers: { 'x-website-key': apiKey },
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || 'Failed to load site configuration.');
  }
  return json.data;
}

export async function submitLead(payload: PublicLeadPayload) {
  const { baseUrl, apiKey } = getApiConfig();
  if (!apiKey) {
    throw new Error(
      'Website API key is not configured. Set VITE_WEBSITE_API_KEY in website/.env.'
    );
  }

  const res = await fetch(`${baseUrl}/inquiries/public/leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-website-key': apiKey,
    },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json?.message || 'Unable to submit inquiry. Please try again.');
  }
  return json.data;
}
