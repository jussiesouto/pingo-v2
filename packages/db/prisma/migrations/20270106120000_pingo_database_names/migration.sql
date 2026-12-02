-- Keep one physical set of bypass digests for both releases during an upgrade.
BEGIN;
CREATE SCHEMA pingo_private;
REVOKE ALL ON SCHEMA pingo_private FROM PUBLIC;
ALTER TABLE rakazo_private.rls_bypass_keys SET SCHEMA pingo_private;
CREATE VIEW rakazo_private.rls_bypass_keys AS
  SELECT digest, created_at FROM pingo_private.rls_bypass_keys;
REVOKE ALL ON rakazo_private.rls_bypass_keys FROM PUBLIC;

CREATE OR REPLACE FUNCTION app_rls_bypass() RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER
  SET search_path = pg_catalog, pg_temp
  AS $$
    SELECT coalesce(current_setting('app.rls_bypass', true) = 'on', false) AND (
      NOT EXISTS (SELECT 1 FROM pingo_private.rls_bypass_keys)
      OR EXISTS (
        SELECT 1 FROM pingo_private.rls_bypass_keys
        WHERE digest = sha256(convert_to(coalesce(current_setting('app.rls_bypass_key', true), ''), 'UTF8'))
      )
    )
  $$;

CREATE OR REPLACE FUNCTION signal_lease_topic(topic text) RETURNS void
LANGUAGE sql AS $signal$
  SELECT pg_notify('pingo_events', json_build_object('topic', topic, 'payload', '', 'protocol', 2)::text);
  SELECT pg_notify('rakazo_events', json_build_object('topic', topic, 'payload', '', 'protocol', 2)::text);
$signal$;
COMMIT;
