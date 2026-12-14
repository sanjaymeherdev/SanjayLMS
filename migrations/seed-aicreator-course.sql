-- ============================================
-- SEED: AICreator — 3 recorded modules, full package or a-la-carte
-- Run this AFTER migrations/add-modular-course-purchases.sql.
--
--   - Full package: ₹799
--   - Each module standalone: ₹299
--   - 3 modules, in order
--
-- Replace the video_url placeholders with real Mux/YouTube links before
-- going live. Re-running this file is NOT idempotent as written (it always
-- inserts a new course row) — delete the previous course first, or add a
-- WHERE NOT EXISTS guard, if you need to run it more than once.
-- ============================================

DO $$
DECLARE
    v_course_id UUID;
BEGIN
    INSERT INTO courses (title, description, price, price_usd, required_tier, is_active)
    VALUES (
        'AICreator-Learn AI Content Creation',
        '3 modules on AI content creation — professional AI images, marketing & shorts with pro editing, and avatars, voice cloning & lipsync. Taught by Sanjay Meher, in Hindi. Buy the full package for ₹799 or just the modules you need at ₹299 each.',
        799.00,
        9.00,   -- USD price for the full package (PayPal)
        'basic',
        true
    )
    RETURNING id INTO v_course_id;

    INSERT INTO course_modules
        (course_id, title, description, video_url, duration, module_order, required_tier, is_premium, is_preview, price, price_usd, is_purchasable_standalone)
    VALUES
        (v_course_id, 'Professional AI Image Generation',
         'Tool overview, prompting for photorealistic & stylized images, fixing/refining AI images in Photopea, and consistent characters & product shots.',
         'REPLACE_WITH_VIDEO_URL_1', NULL, 1, 'basic', false, false, 299.00, 3.50, true),

        (v_course_id, 'AI Marketing, Shorts Video & Professional Editing',
         'Make engaging AI videos for social media marketing and advertisement. Plan with storyboards and visual roadmaps, mix AI generation with manual editing, learn professional video editing essentials, and polish footage for client delivery.',
         'REPLACE_WITH_VIDEO_URL_2', NULL, 2, 'basic', false, false, 299.00, 3.50, true),

        (v_course_id, 'AI Avatars, Cloning & Lipsync Videos',
         'Voice cloning & AI narration, lipsync avatar videos, talking-head explainers & ads, Synthesia-style avatar creation.',
         'REPLACE_WITH_VIDEO_URL_3', NULL, 3, 'basic', false, false, 299.00, 3.50, true);

    RAISE NOTICE 'AICreator course created with id %', v_course_id;
END $$;
