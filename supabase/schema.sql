-- EstateTrack Database Schema
-- Run this in the Supabase SQL Editor

-- Drop tables if they exist (for clean re-runs)
drop table if exists referrals;
drop table if exists affiliates;
drop table if exists properties;

-- Properties table
create table properties (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  location    text not null,
  price       bigint not null,
  bedrooms    integer not null,
  bathrooms   integer not null,
  type        text not null,
  description text not null,
  image_url   text not null,
  created_at  timestamptz default now()
);

-- Affiliates table
create table affiliates (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  email         text unique not null,
  phone         text not null,
  password      text not null,
  referral_code text unique not null,
  created_at    timestamptz default now()
);

-- Referrals table
create table referrals (
  id             uuid primary key default gen_random_uuid(),
  affiliate_id   uuid references affiliates(id) on delete cascade,
  referral_code  text not null,
  visitor_id     text not null,
  property_id    uuid references properties(id) on delete cascade,
  property_title text not null,
  contacted_at   timestamptz default now()
);

-- Disable RLS for prototype (no Supabase Auth used)
alter table properties disable row level security;
alter table affiliates disable row level security;
alter table referrals disable row level security;

-- Seed: 6 Nigerian properties
insert into properties (title, location, price, bedrooms, bathrooms, type, description, image_url) values
(
  '4-Bedroom Luxury Duplex in Maitama',
  'Maitama, Abuja',
  285000000,
  4,
  4,
  'Duplex',
  'A stunning 4-bedroom luxury duplex nestled in the heart of Maitama, Abuja''s most prestigious neighbourhood. Features spacious living areas, a modern kitchen with fitted appliances, a private garden, and 24/7 security. Perfect for families seeking comfort and exclusivity in the capital.',
  'https://picsum.photos/seed/prop1/800/500'
),
(
  '3-Bedroom Apartment in Lekki Phase 1',
  'Lekki, Lagos',
  95000000,
  3,
  3,
  'Apartment',
  'Contemporary 3-bedroom apartment located in the thriving Lekki Phase 1 corridor. Features high ceilings, large windows with city views, a fitted kitchen, and access to a shared gym and swimming pool. Walking distance from major shopping centres and restaurants.',
  'https://picsum.photos/seed/prop2/800/500'
),
(
  '5-Bedroom Terrace in Wuse 2',
  'Wuse 2, Abuja',
  320000000,
  5,
  5,
  'Terrace',
  'Elegant 5-bedroom terrace house in the commercial heart of Wuse 2. This meticulously finished property boasts a rooftop terrace, smart home features, a full BQ, and premium finishes throughout. Ideal for executives and diplomats looking for sophisticated urban living.',
  'https://picsum.photos/seed/prop3/800/500'
),
(
  '2-Bedroom Serviced Apartment on Victoria Island',
  'Victoria Island, Lagos',
  75000000,
  2,
  2,
  'Apartment',
  'Fully serviced 2-bedroom apartment in one of Lagos'' most sought-after addresses. Located minutes from the Eko Atlantic, top restaurants, and financial institutions. Comes with 24-hour electricity backup, concierge service, and secure underground parking.',
  'https://picsum.photos/seed/prop4/800/500'
),
(
  '4-Bedroom GRA Duplex in Port Harcourt',
  'GRA, Port Harcourt',
  120000000,
  4,
  4,
  'Duplex',
  'Spacious 4-bedroom duplex in the serene Government Residential Area of Port Harcourt. Features a large compound with landscaped garden, modern kitchen, tiled floors throughout, fitted wardrobes, and a boys'' quarters. Set in a quiet, well-maintained estate.',
  'https://picsum.photos/seed/prop5/800/500'
),
(
  '3-Bedroom Terrace in Asokoro',
  'Asokoro, Abuja',
  45000000,
  3,
  3,
  'Terrace',
  'Well-finished 3-bedroom terrace in the diplomatic zone of Asokoro, Abuja. Features a modern open-plan living area, fitted kitchen, tiled compound, and excellent road access. Situated close to major embassies, the National Hospital, and Asokoro District Hospital.',
  'https://picsum.photos/seed/prop6/800/500'
);
