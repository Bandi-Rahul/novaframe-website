export interface FaqItem {
  id: string;
  q: string;
  a: string;
  // Telugu line, copied unchanged from the original site.
  te?: string;
}

export const FAQ: FaqItem[] = [
  {
    id: 'areas',
    q: 'Which areas do you work in?',
    a: 'Andhra Pradesh and Telangana. Tell us your town when you get in touch. If your business is far from us, we confirm any travel cost on the first call.',
    te: 'ఆంధ్రప్రదేశ్, తెలంగాణ రెండింటిలోనూ పని చేస్తాం. మీ ఊరు చెప్పండి. దూరం ఎక్కువైతే ప్రయాణ ఖర్చు ముందే చెబుతాం.',
  },
  {
    id: 'languages',
    q: 'Which languages can you make videos in?',
    a: 'Telugu, English and Tinglish, which is Telugu and English mixed. You choose the language for each video, and captions match it.',
    te: 'తెలుగు, ఇంగ్లీష్, తెలుగు-ఇంగ్లీష్ మిక్స్ (Tinglish). ప్రతి వీడియోకి మీరు భాష ఎంచుకోవచ్చు.',
  },
  {
    id: 'sample',
    q: 'What is the free sample Reel?',
    a: 'One short vertical video made for your business, so you can judge our work on your own business before deciding anything. There is no obligation.',
  },
  {
    id: 'cost',
    q: 'How much will it cost?',
    a: 'Packages start at ₹16,000 a month for videos and ₹24,000 for a website. After a short call we confirm the exact price. Extra videos, added revisions and on-location shoots cost extra.',
  },
  {
    id: 'visits',
    q: 'How often do you need to visit my business?',
    a: 'Usually once a month. One shoot day gives us enough footage for 8 to 12 videos.',
  },
  {
    id: 'needs',
    q: 'What do you need from me?',
    a: "Your logo, photos and brand details, plus access to your social pages. Admin access through Meta Business Suite works if you'd rather not share logins.",
  },
  {
    id: 'payment',
    q: 'How does payment work?',
    a: 'Monthly packages are paid in advance. Websites are 50% upfront and 50% on delivery.',
  },
  {
    id: 'ads',
    q: 'Who pays for ads?',
    a: 'You do. The ad budget goes directly to Meta or Google. Our fee covers setting up and managing the ads in the Growth package.',
  },
  {
    id: 'ownership',
    q: 'Who owns the videos and the website?',
    a: "After full payment, the finished videos and website are yours to use for your business. We keep the raw footage and project files, and we may show the work in our portfolio unless you tell us in writing that you'd rather we didn't.",
  },
  {
    id: 'results',
    q: 'Can you promise results?',
    a: "No. We can't promise followers or sales. Every month we share views, reach, followers and enquiries, and tell you what we'd do next.",
  },
];

export const faqByIds = (ids: string[]) => ids.map((id) => FAQ.find((f) => f.id === id)!);
