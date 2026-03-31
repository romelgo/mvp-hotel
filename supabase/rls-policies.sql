-- ============================================================
-- RLS POLICIES FOR MVP-HOTEL
-- Ejecutar en: Supabase → SQL Editor
-- ============================================================

-- ─────────────────────────────────────────────
-- 1. TABLA: properties
-- ─────────────────────────────────────────────

-- Lectura pública (cualquiera puede ver propiedades)
CREATE POLICY "public_select_properties"
  ON properties
  FOR SELECT
  USING (true);

-- Solo admins pueden insertar
CREATE POLICY "admin_insert_properties"
  ON properties
  FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

-- Solo admins pueden actualizar
CREATE POLICY "admin_update_properties"
  ON properties
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

-- Solo admins pueden eliminar
CREATE POLICY "admin_delete_properties"
  ON properties
  FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

-- ─────────────────────────────────────────────
-- 2. TABLA: user_roles
-- ─────────────────────────────────────────────

-- Lectura pública (necesaria para que las políticas de properties funcionen)
CREATE POLICY "public_select_user_roles"
  ON user_roles
  FOR SELECT
  USING (true);

-- Solo admins pueden gestionar roles
CREATE POLICY "admin_insert_user_roles"
  ON user_roles
  FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

CREATE POLICY "admin_update_user_roles"
  ON user_roles
  FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

CREATE POLICY "admin_delete_user_roles"
  ON user_roles
  FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

-- ─────────────────────────────────────────────
-- 3. STORAGE: property-images bucket
-- ─────────────────────────────────────────────

-- Lectura pública de imágenes
CREATE POLICY "public_select_property_images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'property-images');

-- Solo admins pueden subir imágenes
CREATE POLICY "admin_insert_property_images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'property-images'
    AND EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

-- Solo admins pueden actualizar/reemplazar imágenes
CREATE POLICY "admin_update_property_images"
  ON storage.objects
  FOR UPDATE
  USING (
    bucket_id = 'property-images'
    AND EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

-- Solo admins pueden eliminar imágenes
CREATE POLICY "admin_delete_property_images"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'property-images'
    AND EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid()
        AND role = 'admin'
    )
  );

-- ─────────────────────────────────────────────
-- 4. MIGRACIÓN: agregar columnas latitude y longitude
-- ─────────────────────────────────────────────

ALTER TABLE properties
  ADD COLUMN IF NOT EXISTS latitude  DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS longitude DOUBLE PRECISION;
