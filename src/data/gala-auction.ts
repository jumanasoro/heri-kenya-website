// What guests can give to and bid on at the HERI@5 gala (12 December 2026).
// Fund-a-Need levels come from the 2023–2026 Fund-a-Need lists (solar panels and the clean
// cooking kit removed for 2026). Auction lots come from the HERI Auction Booklet 2026.
// To change the page, edit the text here: the gala page builds itself from these lists.

export type NeedOption = { title: string; impact?: string };
export type NeedLevel = { amount: number; options: NeedOption[] };

export const fundANeed: NeedLevel[] = [
  {
    amount: 50,
    options: [
      { title: 'Eco Club farm tour', impact: 'Brings a school Eco Club to the BSF farm to see waste become a resource.' },
      { title: 'One community clean-up', impact: 'Removes 150–200 kg of waste with 20–30 volunteers and clears mosquito breeding sites.' },
      { title: 'Plant 250 trees or restore mangroves', impact: 'Restores habitats and protects the coastline that local fishers depend on.' },
      { title: 'Eco-tourism awareness for the farm', impact: 'Brings visitors to the BSF farm and builds income for HERI-Kenya.' },
      { title: 'Adopt a BSF breeding cage', impact: 'Keeps the farm supplied with Black Soldier Fly eggs.' },
    ],
  },
  {
    amount: 100,
    options: [
      { title: 'Adopt a BSF waste-processing bed', impact: 'Turns 400 kg of organic waste a month into 30 kg of fertiliser and 30 kg of animal feed.' },
      { title: 'Adopt a BSF breeding colony', impact: 'Produces 100 g of eggs, enough to process 400–600 kg of waste a month.' },
      { title: 'Adopt a community tree nursery', impact: 'Raises 3,000–4,000 seedlings a year for local reforestation.' },
      { title: 'Give 10 environmental health comic books', impact: 'Reaches 100 pupils aged 8–14 with our new comic book.' },
      { title: 'Train a community champion', impact: 'Trains one community member to lead on health and the environment.' },
    ],
  },
  {
    amount: 250,
    options: [
      { title: 'Train Community Service Providers at the farm', impact: 'Trains 15–20 local leaders, who together reach about 500 people.' },
      { title: 'A micro vertical garden kit', impact: 'Sets up one garden of 100 plants to teach food security at the farm.' },
      { title: 'A waste sorting station', impact: 'Bins and tools to sort 500–1,000 kg of waste and train others to do it.' },
      { title: 'Toolkits for community leaders', impact: 'Simple guides on health and environment topics for ongoing community teaching.' },
    ],
  },
  {
    amount: 500,
    options: [
      { title: 'A community health and environment forum', impact: 'Reaches 100–200 people on climate, health and pollution.' },
      { title: 'A plastic recycling and upcycling starter kit', impact: 'Starts a small unit turning plastic waste into products to sell.' },
      { title: 'A school climate science kit', impact: 'Equips one school: 80–120 pupils and 4–6 teachers.' },
      { title: 'Tree planting at local festivals', impact: 'Plants trees with schools and cultural groups during community events.' },
    ],
  },
  {
    amount: 1000,
    options: [
      { title: 'An Eco Club for one school for a year', impact: '50–100 learners, year-round activities and 500–800 trees planted.' },
      { title: 'The community health app', impact: 'Lets residents report hazards and track waste in real time.' },
      { title: 'Train a women’s or youth group as eco-champions', impact: 'Reaches community members who are often left out.' },
      { title: 'Community monitoring', impact: 'Trains a group to track water quality and tree loss.' },
      { title: 'Plant native trees with primary school children', impact: 'Brings shade and green cover to school grounds.' },
    ],
  },
  {
    amount: 2500,
    options: [
      { title: 'A mentored research internship', impact: 'Mentoring and career development for one young Kenyan woman scientist.' },
      { title: '40 more BSF beds', impact: 'Expands how much waste the farm can process.' },
      { title: 'Research the community can use', impact: 'Turns research findings into simple messages and action.' },
    ],
  },
  {
    amount: 5000,
    options: [
      { title: 'Citizen science and policy research', impact: '30–50 local data collectors and 300–500 households, generating evidence for county policy.' },
      { title: 'Staff and operations for one month', impact: 'Keeps the team and the farm running.' },
      { title: 'A policy campaign', impact: 'Pushes for change on a key local health or environment issue.' },
    ],
  },
  {
    amount: 10000,
    options: [
      { title: 'Core operations and long-term research', impact: 'Sustains HERI-Kenya’s work and lets us plan ahead.' },
      { title: 'Seed an endowment fund', impact: 'Builds lasting income for future research and projects.' },
      { title: 'A month of youth trainings', impact: 'Daily trainings on climate, health and sustainability for youth groups.' },
    ],
  },
];

export type Lot = { number: string; title: string; summary: string; donor: string; note?: string };

export const auctionLots: Lot[] = [
  {
    number: 'Warm-up',
    title: 'Name a Black Soldier Fly',
    summary:
      'Name one of the flies that turn our organic waste into fertiliser and feed. The name, and yours, will be shown on this website for a year.',
    donor: 'HERI BSF Farm',
  },
  {
    number: 'Lot 1',
    title: 'Handcrafted jewellery and textiles from Kenya',
    summary:
      'A HERI tote bag, two lesos, a beaded jewellery set and handmade wooden and recycled-paper bead pieces, chosen by our Treasurer, Christine Lucas. Three packages to win.',
    donor: 'HERI-Kenya team',
  },
  {
    number: 'Lot 2',
    title: 'A full case of Robert Mondavi Cabernet Sauvignon Reserve 2001',
    summary: 'Twelve bottles of a rare, highly rated Napa reserve, now at its best.',
    donor: 'Randi Shafton',
  },
  {
    number: 'Lot 3',
    title: 'Hendry wine tour and tasting for 4, plus 3 bottles',
    summary:
      'A private tasting at Hendry Ranch, a family vineyard in Napa since 1939, with three bottles to take home.',
    donor: 'Hendry Wines',
  },
  {
    number: 'Lot 4',
    title: 'California Academy of Sciences tour for 6',
    summary:
      'A two-hour behind-the-scenes tour of the research collections with Chief of Science Shannon Bennett, then the rest of the day at the Academy.',
    donor: 'California Academy of Sciences and Shannon Bennett',
  },
  {
    number: 'Lot 5',
    title: 'Hopkins Marine Station visit and 4 Monterey Bay Aquarium tickets',
    summary:
      'A lab tour of Stanford’s marine station with ecologist Giulio DeLeo, then a day at the Monterey Bay Aquarium.',
    donor: 'Hopkins Marine Station and Giulio DeLeo',
  },
  {
    number: 'Lot 6',
    title: 'A custom framed pet portrait',
    summary: 'An original portrait of your pet in the style of the Old Masters by artist Aditi Bhalla.',
    donor: 'Aditi Bhalla',
    note: 'Delivered after May 2027.',
  },
  {
    number: 'Lot 7',
    title: '4 days and 3 nights in a Napa Valley home for 8',
    summary: 'A three-bedroom home with a pool casita in downtown Napa, close to Oxbow Market.',
    donor: 'Cammi and Marie Phillips',
    note: 'Major holidays excluded.',
  },
  {
    number: 'Lot 8',
    title: 'A week in McLean, Virginia, for 6',
    summary: 'A five-bedroom home on a quiet cul-de-sac, 20 minutes from Washington, DC.',
    donor: 'Katherine Connors',
  },
  {
    number: 'Lot 9',
    title: 'HERI immersion in coastal Kenya with Desiree and Juma',
    summary:
      'Six days and five nights in Diani: visit villages, schools and our farm, take a class at the HERI Hub, join a clean-up and plant trees, with home-cooked Kenyan food.',
    donor: 'HERI-Kenya team',
    note: 'Flights and accommodation not included.',
  },
];

export const lastHeriHero = {
  title: 'The Last HERI Hero: name the BSF Love Shack',
  summary:
    'At the end of Fund-a-Need, the last person to give (at least $50, as many times as you like) wins the naming rights to the farm’s fly breeding room, with a placard at the farm and a social media shout-out.',
};
