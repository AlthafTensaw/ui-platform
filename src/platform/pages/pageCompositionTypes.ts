import type { ContainerType, LayoutArchetypeId, SurfaceType, ZoneId } from '../archetypes/layoutArchetypes';
import type { WidgetInstanceConfig } from '../widgets/widgetTypes';

export interface SurfaceDefinition {
  surfaceId: string;
  surfaceType: SurfaceType;
  hostZone: 'modalSurface' | 'assistantSurface' | 'chatSurface';
  visibleByDefault: boolean;
  rootWidgetId?: string;
  nestedFlowSupport: boolean;
}

export interface ContainerInstanceDefinition {
  containerId: string;
  containerType: ContainerType;
  zone: ZoneId;
  title?: string;
  visibleByDefault: boolean;
  collapsible?: boolean;
  resizable?: boolean;
  defaultActiveTab?: string;
  instanceConfig?: Record<string, unknown>;
  widgets: WidgetInstanceConfig[];
}

export interface PageContext {
  clinicId?: string | number;
  patientId?: string | number;
  accountId?: string | number;
  claimId?: string | number;
  encounterId?: string | number;
  appointmentId?: string | number;
  remitId?: string | number;
  activeTabId?: string;
  filters?: Record<string, unknown>;
  sort?: Record<string, unknown>;
}

export interface PageManifest {
  pageId: string;
  pageVersion: string;
  title: string;
  appId: string;
  moduleId: string;
  layoutArchetypeId: LayoutArchetypeId;
  primaryContextType: string;
  supportsUserPreferences: {
    panelWidths: boolean;
    sortState: boolean;
    filterState: boolean;
  };
  supportsDirtyStateProtection: boolean;
  supportedSurfaces: Array<'modalSurface' | 'assistantSurface' | 'chatSurface'>;
}

export interface PageCompositionDefinition {
  pageId: string;
  pageVersion: string;
  title: string;
  moduleId: string;
  appId: string;
  layoutArchetypeId: LayoutArchetypeId;
  primaryContextType: string;
  supportsUserPreferences: {
    panelWidths: boolean;
    sortState: boolean;
    filterState: boolean;
  };
  zones: Partial<Record<ZoneId, ContainerInstanceDefinition[]>>;
  surfaces?: Partial<Record<'modalSurface' | 'assistantSurface' | 'chatSurface', SurfaceDefinition[]>>;
  permissions?: {
    view: string[];
    actions?: Record<string, string[]>;
  };
  featureFlags?: string[];
  persistence?: {
    preferenceScope: 'user';
    serverBacked: true;
    localCacheEnabled: true;
  };
  dirtyStateProtection: {
    enabled: boolean;
    blockingContextChanges: boolean;
  };
}

export type PageRegistry = Record<string, PageCompositionDefinition>;
