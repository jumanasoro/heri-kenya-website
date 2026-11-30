// The HERI@5 fundraising gala (our 6th annual gala). Leave a field as null until it is confirmed:
// the website then shows "To be announced" instead of guessing.
import type { ImageMetadata } from 'astro';
import galaImage from '../assets/images/media/research-team-microscope.webp';

export type Gala = {
  title: string;
  tagline: string;
  date: string; // ISO date, used for the countdown
  dateLabel: string;
  time: string | null;
  venue: string | null;
  dressCode: string | null;
  tickets: string | null; // e.g. 'KES 5,000 per seat · KES 50,000 per table of 10'
  ticketLink: string | null; // external ticketing page, if any
  intro: string;
  supports: string[];
  programme: { time: string; item: string }[] | null;
  image: ImageMetadata;
  imageAlt: string;
  // The site-wide banner and homepage feature hide automatically after this date.
  showUntil: string;
};

export const gala: Gala = {
  title: 'HERI@5 Annual Fundraising Gala',
  tagline: 'Our 6th annual gala, celebrating five years of science with purpose',
  date: '2026-12-12',
  dateLabel: 'Saturday, 12 December 2026',
  time: '10:00 AM Pacific · 1:00 PM Eastern · 9:00 PM in Kenya (pre-show from 9:30 AM Pacific)',
  venue: 'Online, live from Kenya. Bay Area guests can join a watch party at the Stanford Farm.',
  dressCode: null,
  tickets: 'Register online: use the Register button on this page',
  ticketLink: 'https://forms.gle/wzsLQy2am7XvXiYQ6',
  intro:
    'Join HERI-Kenya, our partners and supporters online for a live auction and Fund-a-Need celebrating five years of science-driven community impact on Kenya’s coast, and help us raise the funds to scale our work in the years ahead.',
  supports: [
    'Expanding the Black Soldier Fly Farm’s waste processing capacity',
    'Building a sustainability training and research hub',
    'Growing green livelihood programmes for youth and women',
    'Strengthening HERI’s capacity to reach more communities',
  ],
  programme: [
    { time: '9:30 AM PT', item: 'Pre-show: another year of HERI-Kenya community activities' },
    { time: '10:00 AM PT', item: 'Karibu! Welcome and introduction with co-founder Desiree LaBeaud' },
    { time: 'Then', item: 'Live auction and Fund-a-Need with Chad Carvey, The Principal Auctioneer' },
    { time: 'Finally', item: 'Closing remarks from Desiree and the HERI-Kenya team, live from Kenya' },
  ],
  image: galaImage,
  imageAlt: 'HERI-Kenya researchers and students examine samples under a microscope',
  showUntil: '2026-12-13',
};

export const galaHref = '/gala/';
