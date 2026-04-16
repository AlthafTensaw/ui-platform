/* ============================================================
   Widget Types & Manifest Standard
   Every widget MUST have a manifest conforming to WidgetManifest.
   ============================================================ */

import type { LayoutArchetypeId, ZoneId, SurfaceType } from '../archetypes/layoutArchetypes';

export type WidgetFamily =
  | 'form'
  | 'summaryCard'
  | 'dataGrid'
  | 'tabs'
  | 'worklist'
  | 'queue'
  | 'document'
  | 'message'
  | 'assistant'
  | 'financial'
  | 'admin'
  | 'analytics'
  | 'custom';

export type WidgetState =
  | 'loading'
  | 'empty'
  | 'error'
  | 'ready'
  | 'stale'
  | 'readOnly'
  | 'permissionDenied'
  | 'unsavedChanges';

export type WidgetLifecycleEvent =
  | 'initialize'
  | 'contextChanged'
  | 'visible'
  | 'hidden'
  | 'refreshRequested'
  | 'dispose';

export interface WidgetManifest {
  widgetId: string;
  widgetVersion: string;
  displayName: string;
  family: WidgetFamily;
  implementationMode: 'schemaDriven' | 'custom';
  schemaType?: string;
  schemaVersion?: string;
  allowedArchetypes: LayoutArchetypeId[];
  allowedZones: ZoneId[];
  allowedSurfaces: SurfaceType[];
  requiredContext: string[];
  optionalContext?: string[];
  permissions: {
    view: string[];
    actions?: Record<string, string[]>;
  };
  standardStates: WidgetState[];
  lifecycleEvents: WidgetLifecycleEvent[];
  capabilities: string[];
  eventSubscriptions: string[];
  eventPublications: string[];
  polling?: {
    enabled: boolean;
    intervalMs?: number;
    activeOnly: true;
    visibleOnly: true;
  };
  dataDependencies?: {
    queryKeys: string[];
    mutationKeys?: string[];
  };
  instanceConfigSchema?: Record<string, unknown>;
  supportsDirtyStateProtection: boolean;
  uiBehavior: {
    loadOnVisible: true;
    refreshOnContextChangeWhenVisible: true;
    refreshOnHidden: false;
  };
  testing: {
    requiresUnitTests: true;
    requiresRenderTests: true;
    requiresInteractionTests: true;
    requiresEventTests: true;
  };
}

export interface BaseWidgetProps {
  instanceId: string;
  widgetId: string;
  widgetVersion?: string;
  titleOverride?: string;
  instanceConfig?: Record<string, unknown>;
}

export interface WidgetInstanceConfig {
  widgetId: string;
  widgetVersion?: string;
  instanceId: string;
  titleOverride?: string;
  props?: Record<string, unknown>;
  visibilityRules?: string[];
  featureFlags?: string[];
}

export interface WidgetRegistryEntry {
  manifest: WidgetManifest;
  component: React.ComponentType<BaseWidgetProps>;
}

export type WidgetRegistry = Record<string, WidgetRegistryEntry>;
