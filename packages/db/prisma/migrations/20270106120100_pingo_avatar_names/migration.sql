-- deferred
-- Older processes and account exports use the previous spelling of the same avatar set.
UPDATE bots SET "avatarSet" = 'pingo' WHERE "avatarSet" = 'rakazo';
UPDATE "user" SET "botAvatarSet" = 'pingo' WHERE "botAvatarSet" = 'rakazo';
