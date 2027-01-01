-- Polo shirt and sweatshirt, for a website whose product list is already kept in the database.
-- A new database takes them from the shipped list instead.
INSERT INTO "products" ("business_id", "key", "group", "name", "tagline", "material", "options", "finishes", "position")
SELECT b."id", v."key", 'streetwear', v."name", v."tagline", v."material", v."options", v."finishes"::jsonb, v."position"
FROM "businesses" b, (VALUES
  ('polo', 'Polo shirt', 'A collared knit for teams, staff and retail.', 'Cotton piqué, 190 to 240 gsm', 'Ribbed collar and cuffs, two or three button placket. Contrast tipping.', '["Embroidery","Screen printing","Woven labels"]', 100),
  ('sweatshirt', 'Sweatshirt', 'A crew neck in loopback or brushed fleece.', 'French terry or brushed fleece, 240 to 380 gsm', 'Crew neck, ribbed cuffs and hem. Regular or oversized fit.', '["Screen printing","Embroidery","Garment dye and wash","Woven labels"]', 101)
) AS v("key", "name", "tagline", "material", "options", "finishes", "position")
WHERE b."slug" = 'clothing' AND EXISTS (SELECT 1 FROM "settings" s WHERE s."key" = 'catalog:clothing')
ON CONFLICT DO NOTHING;
