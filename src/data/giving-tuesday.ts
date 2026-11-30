// GivingTuesday campaign, 1–12 December 2026: from GivingTuesday to the HERI@5 gala.
// Edit the text here and the campaign page (/giving-tuesday/), the site banner and the
// homepage link all update. Everything hides automatically after `showUntil`.

export const campaign = {
  title: 'GivingTuesday to Gala',
  slogan: 'Give a little. Change a lot.',
  // Shown in the banner and on the page.
  dateLabel: 'Tuesday 1 to Saturday 12 December 2026',
  shortDates: '1–12 December',
  start: '2026-12-01',
  end: '2026-12-12',
  // Banner and homepage link show from the launch until this date (the day after the gala).
  showUntil: '2026-12-13',
  // Partners who reply by this date are thanked in the gala programme and promotions.
  partnerReplyBy: 'Monday 7 December 2026',
  intro:
    'This GivingTuesday, HERI-Kenya is starting a 12-day campaign that ends at our HERI@5 gala on 12 December. Every gift helps us scale our work for healthier communities and resilient environments on Kenya’s coast. Companies can join in too: host, fly or match, and share in the thanks and visibility.',
};

export const campaignHref = '/giving-tuesday/';

export const milestones = [
  { date: 'Tue 1 Dec', title: 'GivingTuesday', text: 'The campaign opens. Give, share and invite a friend.' },
  { date: 'Mon 7 Dec', title: 'Partner deadline', text: 'Companies who confirm by today are named in the gala programme.' },
  { date: 'Sat 12 Dec', title: 'HERI@5 gala', text: 'Live auction and Fund-a-Need online, with a watch party at the Stanford Farm.' },
];

// Example gifts. Amounts match the gala's Fund-a-Need levels.
export const exampleGifts = [
  { amount: 50, text: 'Brings a school Eco Club to the Black Soldier Fly farm for a tour.' },
  { amount: 100, text: 'Adopts a community tree nursery that raises 3,000–4,000 seedlings a year.' },
  { amount: 500, text: 'Runs a community forum on climate, health and pollution for 100–200 people.' },
  { amount: 1000, text: 'Supports an Eco Club in one school for a whole year.' },
];

export type PartnerOffer = {
  id: string;
  title: string;
  // Who the offer suits.
  for: string;
  // Local (Diani and Kwale), national (Kenya) or international companies.
  reach: ('Local' | 'National' | 'International')[];
  text: string;
  // How the partner is recognised.
  recognition: string;
};

export const partnerOffers: PartnerOffer[] = [
  {
    id: 'host',
    title: 'Host our Diani immersion',
    for: 'Hotels, lodges and villas',
    reach: ['Local', 'National'],
    text: 'One of our auction lots is a 6-day, 5-night immersion in Diani hosted by our team. Donate five nights of accommodation for the winners (4 people), redeemable until December 2028 on dates agreed with you.',
    recognition: 'Official accommodation partner of the auction, gala, newsletter and social media.',
  },
  {
    id: 'fly',
    title: 'Fly the winners',
    for: 'Airlines and air charters',
    reach: ['National', 'International'],
    text: 'Donate return flights for the immersion winners, to Kenya or between Nairobi and Ukunda, redeemable until December 2028.',
    recognition: 'Official airline partner of the auction, gala, newsletter and social media.',
  },
  {
    id: 'excursion',
    title: 'Add an excursion',
    for: 'Tour operators and activity providers',
    reach: ['Local', 'National'],
    text: 'Give the winners an unforgettable day out, such as a Kisite-Mpunguti marine park trip or a Shimba Hills safari.',
    recognition: 'Official excursion partner of the auction, gala, newsletter and social media.',
  },
  {
    id: 'match',
    title: 'Match our donors’ gifts',
    for: 'Any company',
    reach: ['Local', 'National', 'International'],
    text: 'Match the gifts our supporters make during the campaign and the gala’s Fund-a-Need, up to an amount you choose. A match doubles every gift and is announced live by our auctioneer.',
    recognition: 'Matching partner, thanked live at the gala and in our follow-up to donors.',
  },
  {
    id: 'sponsor',
    title: 'Sponsor the experience',
    for: 'Businesses, banks and foundations',
    reach: ['National', 'International'],
    text: 'Cover the on-the-ground costs of hosting the immersion winners, such as transport, meals and community visits, so more of every dollar raised goes to our programmes.',
    recognition: 'Official sponsor of the immersion experience.',
  },
  {
    id: 'give',
    title: 'Give or spread the word',
    for: 'Any company',
    reach: ['Local', 'National', 'International'],
    text: 'Make a direct contribution of any amount, or share the campaign with your customers, guests and staff.',
    recognition: 'Logo in our gala materials, thanks from the auctioneer and recognition after the event.',
  },
];

// Longer-term partnerships we invite companies to explore after the campaign.
export const beyondCampaign = [
  {
    title: 'Become a green partner',
    text: 'Send your kitchen’s food waste to our Black Soldier Fly farm, where it becomes animal feed and organic fertiliser.',
  },
  {
    title: 'Adopt a project',
    text: 'Fund a named project with results you can report, from a school tree nursery (US$100) to an Eco Club in a school for a year (US$1,000).',
  },
];

export const partnerBenefits = [
  'Visibility with our international supporters, especially in the San Francisco Bay Area and the Stanford University community',
  'Your name or logo in our auction promotions, gala materials, newsletter and social media',
  'Thanks live from Chad Carvey, our auctioneer, during the gala',
  'A clear, reportable contribution to health and the environment in Diani',
];

export const partnerInterests = [
  'Host the Diani immersion (accommodation)',
  'Fly the winners (flights)',
  'Add an excursion',
  'Match donors’ gifts',
  'Sponsor the experience',
  'Give or spread the word',
  'Become a green partner or adopt a project',
];
