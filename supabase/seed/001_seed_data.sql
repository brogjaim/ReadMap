-- ReadMap Seed Data
-- Sarah J. Maas + Kristen Ashley (starter set)

-- ======================
-- AUTHORS
-- ======================

INSERT INTO authors (id, name, slug, bio) VALUES
('a1000000-0000-0000-0000-000000000001', 'Sarah J. Maas', 'sarah-j-maas', 'Bestselling author of Throne of Glass, A Court of Thorns and Roses, and Crescent City series.'),
('a1000000-0000-0000-0000-000000000002', 'Kristen Ashley', 'kristen-ashley', 'Author of numerous interconnected contemporary romance series including Rock Chick, Dream Man, Chaos, and more.');

-- ======================
-- UNIVERSES
-- ======================

INSERT INTO universes (id, name, slug, description, primary_author_id) VALUES
('u1000000-0000-0000-0000-000000000001', 'Sarah J. Maas Universe', 'sarah-j-maas-universe', 'Connected fantasy worlds of Throne of Glass, ACOTAR, and Crescent City.', 'a1000000-0000-0000-0000-000000000001'),
('u1000000-0000-0000-0000-000000000002', 'Kristen Ashley Universe', 'kristen-ashley-universe', 'Large interconnected contemporary romance universe spanning multiple series.', 'a1000000-0000-0000-0000-000000000002');

-- ======================
-- SERIES - Sarah J. Maas
-- ======================

INSERT INTO series (id, name, slug, author_id, universe_id, description) VALUES
('s1000000-0000-0000-0000-000000000001', 'Throne of Glass', 'throne-of-glass', 'a1000000-0000-0000-0000-000000000001', 'u1000000-0000-0000-0000-000000000001', 'Epic fantasy series following assassin Celaena Sardothien.'),
('s1000000-0000-0000-0000-000000000002', 'A Court of Thorns and Roses', 'a-court-of-thorns-and-roses', 'a1000000-0000-0000-0000-000000000001', 'u1000000-0000-0000-0000-000000000001', 'Fantasy romance series beginning with Feyre Archeron.'),
('s1000000-0000-0000-0000-000000000003', 'Crescent City', 'crescent-city', 'a1000000-0000-0000-0000-000000000001', 'u1000000-0000-0000-0000-000000000001', 'Urban fantasy series set in the city of Lunathion.');

-- ======================
-- SERIES - Kristen Ashley
-- ======================

INSERT INTO series (id, name, slug, author_id, universe_id, description) VALUES
('s1000000-0000-0000-0000-000000000010', 'Rock Chick', 'rock-chick', 'a1000000-0000-0000-0000-000000000002', 'u1000000-0000-0000-0000-000000000002', 'The original Rock Chick series.'),
('s1000000-0000-0000-0000-000000000011', 'Dream Man', 'dream-man', 'a1000000-0000-0000-0000-000000000002', 'u1000000-0000-0000-0000-000000000002', 'Spin-off from Rock Chick focusing on the Nightingale Investigation team.'),
('s1000000-0000-0000-0000-000000000012', 'Chaos', 'chaos', 'a1000000-0000-0000-0000-000000000002', 'u1000000-0000-0000-0000-000000000002', 'Motorcycle club series connected to Dream Man and Rock Chick.'),
('s1000000-0000-0000-0000-000000000013', 'Dream Team', 'dream-team', 'a1000000-0000-0000-0000-000000000002', 'u1000000-0000-0000-0000-000000000002', 'Later series combining elements from Rock Chick and Dream Man.'),
('s1000000-0000-0000-0000-000000000014', 'Unfinished Hero', 'unfinished-hero', 'a1000000-0000-0000-0000-000000000002', 'u1000000-0000-0000-0000-000000000002', 'Series featuring Knight Sebring.'),
('s1000000-0000-0000-0000-000000000015', 'The ''Burg', 'the-burg', 'a1000000-0000-0000-0000-000000000002', 'u1000000-0000-0000-0000-000000000002', 'Small-town romance series set in the ''Burg.'),
('s1000000-0000-0000-0000-000000000016', 'Colorado Mountain', 'colorado-mountain', 'a1000000-0000-0000-0000-000000000002', 'u1000000-0000-0000-0000-000000000002', 'Series set in the Colorado mountains.');

-- ======================
-- BOOKS - Sarah J. Maas (key titles)
-- ======================

INSERT INTO books (id, title, slug, author_id, series_id, series_position, universe_id, is_released) VALUES
-- Throne of Glass
('b1000000-0000-0000-0000-000000000001', 'Throne of Glass', 'throne-of-glass', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 1, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000002', 'Crown of Midnight', 'crown-of-midnight', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 2, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000003', 'Heir of Fire', 'heir-of-fire', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 3, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000004', 'Queen of Shadows', 'queen-of-shadows', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 4, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000005', 'Empire of Storms', 'empire-of-storms', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 5, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000006', 'Tower of Dawn', 'tower-of-dawn', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 6, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000007', 'Kingdom of Ash', 'kingdom-of-ash', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000001', 7, 'u1000000-0000-0000-0000-000000000001', true),

-- ACOTAR
('b1000000-0000-0000-0000-000000000010', 'A Court of Thorns and Roses', 'a-court-of-thorns-and-roses', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 1, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000011', 'A Court of Mist and Fury', 'a-court-of-mist-and-fury', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 2, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000012', 'A Court of Wings and Ruin', 'a-court-of-wings-and-ruin', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 3, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000013', 'A Court of Frost and Starlight', 'a-court-of-frost-and-starlight', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 4, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000014', 'A Court of Silver Flames', 'a-court-of-silver-flames', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000002', 5, 'u1000000-0000-0000-0000-000000000001', true),

-- Crescent City
('b1000000-0000-0000-0000-000000000020', 'House of Earth and Blood', 'house-of-earth-and-blood', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000003', 1, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000021', 'House of Sky and Breath', 'house-of-sky-and-breath', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000003', 2, 'u1000000-0000-0000-0000-000000000001', true),
('b1000000-0000-0000-0000-000000000022', 'House of Flame and Shadow', 'house-of-flame-and-shadow', 'a1000000-0000-0000-0000-000000000001', 's1000000-0000-0000-0000-000000000003', 3, 'u1000000-0000-0000-0000-000000000001', true);

-- ======================
-- BOOKS - Kristen Ashley (key titles)
-- ======================

INSERT INTO books (id, title, slug, author_id, series_id, series_position, universe_id, is_released) VALUES
-- Rock Chick (sample)
('b1000000-0000-0000-0000-000000000030', 'Rock Chick', 'rock-chick', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000010', 1, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000031', 'Rock Chick Rescue', 'rock-chick-rescue', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000010', 2, 'u1000000-0000-0000-0000-000000000002', true),

-- Dream Man
('b1000000-0000-0000-0000-000000000040', 'Mystery Man', 'mystery-man', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000011', 1, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000041', 'Wild Man', 'wild-man', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000011', 2, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000042', 'Law Man', 'law-man', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000011', 3, 'u1000000-0000-0000-0000-000000000002', true),

-- Chaos
('b1000000-0000-0000-0000-000000000050', 'Own the Wind', 'own-the-wind', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000012', 1, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000051', 'Fire Inside', 'fire-inside', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000012', 2, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000052', 'Ride Steady', 'ride-steady', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000012', 3, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000053', 'Walk Through Fire', 'walk-through-fire', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000012', 4, 'u1000000-0000-0000-0000-000000000002', true),

-- Unfinished Hero
('b1000000-0000-0000-0000-000000000060', 'Knight', 'knight', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000014', 1, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000061', 'Crawl', 'crawl', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000014', 2, 'u1000000-0000-0000-0000-000000000002', true),

-- The 'Burg
('b1000000-0000-0000-0000-000000000070', 'For You', 'for-you', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000015', 1, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000071', 'At Peace', 'at-peace', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000015', 2, 'u1000000-0000-0000-0000-000000000002', true),

-- Colorado Mountain
('b1000000-0000-0000-0000-000000000080', 'The Gamble', 'the-gamble', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000016', 1, 'u1000000-0000-0000-0000-000000000002', true),
('b1000000-0000-0000-0000-000000000081', 'Jagged', 'jagged', 'a1000000-0000-0000-0000-000000000002', 's1000000-0000-0000-0000-000000000016', 3, 'u1000000-0000-0000-0000-000000000002', true);

-- ======================
-- CONNECTIONS (Verified relationships)
-- ======================

-- Sarah J. Maas: Same-series dependencies (required)
INSERT INTO connections (from_book_id, to_book_id, connection_type, importance, notes, verification_status, evidence_source) VALUES
-- TOG internal
('b1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000002', 'same_series', 'required', 'Direct sequel in Throne of Glass series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000003', 'same_series', 'required', 'Direct sequel in Throne of Glass series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000004', 'same_series', 'required', 'Direct sequel in Throne of Glass series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000005', 'same_series', 'required', 'Direct sequel in Throne of Glass series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000006', 'same_series', 'required', 'Direct sequel in Throne of Glass series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000007', 'same_series', 'required', 'Direct sequel in Throne of Glass series.', 'verified', 'Series order'),

-- ACOTAR internal
('b1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000011', 'same_series', 'required', 'Direct sequel in ACOTAR series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000012', 'same_series', 'required', 'Direct sequel in ACOTAR series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000012', 'b1000000-0000-0000-0000-000000000013', 'same_series', 'required', 'Direct sequel / novella in ACOTAR series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000013', 'b1000000-0000-0000-0000-000000000014', 'same_series', 'required', 'Direct sequel in ACOTAR series.', 'verified', 'Series order'),

-- Crescent City internal
('b1000000-0000-0000-0000-000000000020', 'b1000000-0000-0000-0000-000000000021', 'same_series', 'required', 'Direct sequel in Crescent City series.', 'verified', 'Series order'),
('b1000000-0000-0000-0000-000000000021', 'b1000000-0000-0000-0000-000000000022', 'same_series', 'required', 'Direct sequel in Crescent City series.', 'verified', 'Series order');

-- Kristen Ashley key cross-series connections
INSERT INTO connections (from_book_id, to_book_id, connection_type, importance, notes, verification_status, evidence_source) VALUES
-- Dream Man comes after Rock Chick
('b1000000-0000-0000-0000-000000000030', 'b1000000-0000-0000-0000-000000000040', 'spin_off', 'strongly_recommended', 'Dream Man is a spin-off of Rock Chick. Reading Rock Chick first provides important background.', 'verified', 'Author universe structure'),

-- Chaos connections
('b1000000-0000-0000-0000-000000000040', 'b1000000-0000-0000-0000-000000000050', 'spin_off', 'strongly_recommended', 'Chaos series spins off from Dream Man / Rock Chick world.', 'verified', 'Author universe structure'),

-- Knight (Unfinished Hero) recommended before Ride Steady (Chaos)
('b1000000-0000-0000-0000-000000000060', 'b1000000-0000-0000-0000-000000000052', 'author_recommended', 'strongly_recommended', 'Knight is frequently recommended before Ride Steady for character background.', 'verified', 'Common reader & author-aligned recommendation'),

-- For You (The 'Burg) recommended before Jagged (Colorado Mountain)
('b1000000-0000-0000-0000-000000000070', 'b1000000-0000-0000-0000-000000000081', 'author_recommended', 'recommended', 'For You introduces characters/context that enhance Jagged.', 'verified', 'Common reader recommendation in KA universe');
