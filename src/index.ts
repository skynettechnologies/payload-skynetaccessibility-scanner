import type { CollectionSlug, Config } from 'payload'

export type PayloadSkynetaccessibilityScannerConfig = {
  /**
   * List of collections to add a custom field
   */
  collections?: Partial<Record<CollectionSlug, true>>
  disabled?: boolean
}

export const payloadSkynetaccessibilityScanner =
  (pluginOptions: PayloadSkynetaccessibilityScannerConfig) =>
  (config: Config): Config => {
    if (!config.collections) {
      config.collections = []
    }
    /**
     * If the plugin is disabled, we still want to keep added collections/fields so the database schema is consistent which is important for migrations.
     * If your plugin heavily modifies the database schema, you may want to remove this property.
     */
    if (pluginOptions.disabled) {
      return config
    }

    if (!config.endpoints) {
      config.endpoints = []
    }

    if (!config.admin) {
      config.admin = {}
    }

    if (!config.admin.components) {
      config.admin.components = {
        actions: ['payload-skynetaccessibility-scanner/client#BeforeDashboardClient'],
      }
    }
    return config
  }
