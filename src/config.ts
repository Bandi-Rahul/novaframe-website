// Single source of site settings. Leave a value empty to hide everything that depends on it.
// Empty values never render in production builds; in `npm run dev` they show as {PLACEHOLDERS}.
export const CONFIG = {
  siteUrl: 'https://getnovaframe.in',
  whatsapp: '918309894930',
  instagram: '',
  email: '',
  city: '',
  responseTime: '',
  // POST target for the contact form (Formspree, Web3Forms, a Google Apps Script URL). Empty = compose-and-WhatsApp mode.
  formEndpoint: '',
  // { provider: 'cloudflare' | 'goatcounter', token: '<beacon token or goatcounter code>' }
  analytics: { provider: '', token: '' },
  heroVideo: '',
  heroPoster: '',
  introReel: '',
  introReelPoster: '',
  legal: {
    entityName: '',
    formProvider: '',
    retentionPeriod: '',
    grievanceName: '',
    grievanceEmail: '',
    lastUpdated: '11 December 2026',
  },
  terms: {
    revisions: '',
    turnaround: '',
    websiteTimeline: '',
    gst: '',
    minimumTerm: '',
    cancellation: '',
  },
};

// In production an empty value is omitted; in dev it shows as {KEY} so gaps are obvious.
export function val(value: string, key: string): string {
  return value || (import.meta.env.DEV ? `{${key}}` : '');
}

const digits = CONFIG.whatsapp.replace(/\D/g, '');
export const waUrl = (text?: string) =>
  `https://wa.me/${digits}` + (text ? `?text=${encodeURIComponent(text)}` : '');
export const waText = digits ? '+' + digits : '';
export const waSample = "Hi Novaframe, I'd like a free sample Reel for my business.";
