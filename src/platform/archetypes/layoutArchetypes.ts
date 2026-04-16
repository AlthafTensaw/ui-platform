/* ============================================================
   Layout Archetype Standard
   Defines the only approved page shells.
   Every page MUST declare exactly one archetype.
   ============================================================ */

export type ZoneId =
  | 'topNav'
  | 'pageHeader'
  | 'toolbar'
  | 'leftPanel'
  | 'mainPanel'
  | 'rightPanel'
  | 'bottomTray'
  | 'modalSurface'
  | 'assistantSurface'
  | 'chatSurface';

export type SurfaceType =
  | 'inline'
  | 'drawer'
  | 'modal'
  | 'popup'
  | 'previewPane'
  | 'assistantPane'
  | 'chatPane';

export type ContainerType =
  | 'stack'
  | 'tabs'
  | 'accordion'
  | 'split'
  | 'grid'
  | 'toolbar'
  | 'surfaceHost';

export type DensityMode = 'compact' | 'standard' | 'expanded';

export type LayoutArchetypeId =
  | 'threePanelWorkspace'
  | 'threePanelWorkspaceWithTabs'
  | 'fullWidthGrid'
  | 'dashboardAnalytics'
  | 'masterDetailAdmin'
  | 'tabbedDetailPage'
  | 'focusModal';

export interface LayoutArchetypeDefinition {
  layoutArchetypeId: LayoutArchetypeId;
  allowedZones: ZoneId[];
  requiredZones: ZoneId[];
  defaultPanelWidths?: Partial<Record<'leftPanel' | 'rightPanel', number>>;
  minPanelWidths?: Partial<Record<'leftPanel' | 'rightPanel', number>>;
  maxPanelWidths?: Partial<Record<'leftPanel' | 'rightPanel', number>>;
  defaultDensity: DensityMode;
  resizableZones?: ZoneId[];
  allowedContainerTypesByZone: Partial<Record<ZoneId, ContainerType[]>>;
  supportsSurfaces: SurfaceType[];
  rules: string[];
}

export const layoutArchetypes: Record<LayoutArchetypeId, LayoutArchetypeDefinition> = {
  threePanelWorkspace: {
    layoutArchetypeId: 'threePanelWorkspace',
    allowedZones: [
      'topNav', 'pageHeader', 'toolbar', 'leftPanel', 'mainPanel',
      'rightPanel', 'bottomTray', 'modalSurface', 'assistantSurface', 'chatSurface',
    ],
    requiredZones: ['topNav', 'leftPanel', 'mainPanel', 'rightPanel', 'modalSurface', 'assistantSurface', 'chatSurface'],
    defaultPanelWidths: { leftPanel: 280, rightPanel: 420 },
    minPanelWidths: { leftPanel: 220, rightPanel: 320 },
    maxPanelWidths: { leftPanel: 420, rightPanel: 560 },
    defaultDensity: 'compact',
    resizableZones: ['leftPanel', 'rightPanel'],
    allowedContainerTypesByZone: {
      leftPanel: ['stack', 'tabs', 'accordion'],
      mainPanel: ['stack', 'grid', 'split', 'accordion'],
      rightPanel: ['stack', 'tabs', 'accordion'],
      bottomTray: ['tabs', 'stack'],
      modalSurface: ['surfaceHost'],
      assistantSurface: ['surfaceHost'],
      chatSurface: ['surfaceHost'],
    },
    supportsSurfaces: ['modal', 'assistantPane', 'chatPane', 'popup', 'drawer'],
    rules: [
      'Use for operational billing workspaces.',
      'Widgets load only when visible and active.',
    ],
  },

  threePanelWorkspaceWithTabs: {
    layoutArchetypeId: 'threePanelWorkspaceWithTabs',
    allowedZones: [
      'topNav', 'pageHeader', 'toolbar', 'leftPanel', 'mainPanel',
      'rightPanel', 'bottomTray', 'modalSurface', 'assistantSurface', 'chatSurface',
    ],
    requiredZones: ['topNav', 'leftPanel', 'mainPanel', 'rightPanel', 'modalSurface', 'assistantSurface', 'chatSurface'],
    defaultPanelWidths: { leftPanel: 280, rightPanel: 420 },
    minPanelWidths: { leftPanel: 220, rightPanel: 320 },
    maxPanelWidths: { leftPanel: 420, rightPanel: 560 },
    defaultDensity: 'compact',
    resizableZones: ['leftPanel', 'rightPanel'],
    allowedContainerTypesByZone: {
      leftPanel: ['stack', 'tabs', 'accordion'],
      mainPanel: ['stack', 'grid', 'split', 'accordion'],
      rightPanel: ['tabs'],
      bottomTray: ['tabs', 'stack'],
      modalSurface: ['surfaceHost'],
      assistantSurface: ['surfaceHost'],
      chatSurface: ['surfaceHost'],
    },
    supportsSurfaces: ['modal', 'assistantPane', 'chatPane', 'popup', 'drawer'],
    rules: [
      'Right panel must contain exactly one top-level tabs container.',
      'Best for operational pages with strong contextual tab behavior.',
    ],
  },

  fullWidthGrid: {
    layoutArchetypeId: 'fullWidthGrid',
    allowedZones: ['topNav', 'pageHeader', 'toolbar', 'mainPanel', 'modalSurface', 'assistantSurface', 'chatSurface'],
    requiredZones: ['topNav', 'mainPanel', 'modalSurface'],
    defaultDensity: 'compact',
    allowedContainerTypesByZone: {
      toolbar: ['toolbar'],
      mainPanel: ['stack', 'grid', 'split'],
      modalSurface: ['surfaceHost'],
      assistantSurface: ['surfaceHost'],
      chatSurface: ['surfaceHost'],
    },
    supportsSurfaces: ['modal', 'assistantPane', 'chatPane', 'popup'],
    rules: ['No leftPanel or rightPanel in this archetype.'],
  },

  dashboardAnalytics: {
    layoutArchetypeId: 'dashboardAnalytics',
    allowedZones: [
      'topNav', 'pageHeader', 'toolbar', 'leftPanel', 'mainPanel',
      'rightPanel', 'modalSurface', 'assistantSurface', 'chatSurface',
    ],
    requiredZones: ['topNav', 'toolbar', 'mainPanel', 'modalSurface'],
    defaultPanelWidths: { leftPanel: 260, rightPanel: 360 },
    minPanelWidths: { leftPanel: 220, rightPanel: 300 },
    maxPanelWidths: { leftPanel: 400, rightPanel: 520 },
    defaultDensity: 'standard',
    resizableZones: ['leftPanel', 'rightPanel'],
    allowedContainerTypesByZone: {
      leftPanel: ['stack', 'tabs'],
      mainPanel: ['grid', 'stack', 'split'],
      rightPanel: ['stack', 'tabs'],
      modalSurface: ['surfaceHost'],
      assistantSurface: ['surfaceHost'],
      chatSurface: ['surfaceHost'],
    },
    supportsSurfaces: ['modal', 'assistantPane', 'chatPane', 'popup'],
    rules: ['Allows optional left/right panels for filters and drill-downs.'],
  },

  masterDetailAdmin: {
    layoutArchetypeId: 'masterDetailAdmin',
    allowedZones: ['topNav', 'pageHeader', 'toolbar', 'leftPanel', 'mainPanel', 'modalSurface', 'assistantSurface'],
    requiredZones: ['topNav', 'leftPanel', 'mainPanel', 'modalSurface'],
    defaultPanelWidths: { leftPanel: 300 },
    minPanelWidths: { leftPanel: 240 },
    maxPanelWidths: { leftPanel: 420 },
    defaultDensity: 'standard',
    resizableZones: ['leftPanel'],
    allowedContainerTypesByZone: {
      leftPanel: ['stack', 'tabs', 'accordion'],
      mainPanel: ['stack', 'grid', 'split'],
      modalSurface: ['surfaceHost'],
      assistantSurface: ['surfaceHost'],
    },
    supportsSurfaces: ['modal', 'assistantPane', 'popup'],
    rules: ['rightPanel and chatSurface are disallowed by default.'],
  },

  tabbedDetailPage: {
    layoutArchetypeId: 'tabbedDetailPage',
    allowedZones: ['topNav', 'pageHeader', 'toolbar', 'mainPanel', 'modalSurface', 'assistantSurface', 'chatSurface'],
    requiredZones: ['topNav', 'pageHeader', 'mainPanel', 'modalSurface'],
    defaultDensity: 'compact',
    allowedContainerTypesByZone: {
      toolbar: ['toolbar'],
      mainPanel: ['tabs'],
      modalSurface: ['surfaceHost'],
      assistantSurface: ['surfaceHost'],
      chatSurface: ['surfaceHost'],
    },
    supportsSurfaces: ['modal', 'assistantPane', 'chatPane', 'popup'],
    rules: ['mainPanel must contain exactly one top-level tabs container.'],
  },

  focusModal: {
    layoutArchetypeId: 'focusModal',
    allowedZones: ['modalSurface'],
    requiredZones: ['modalSurface'],
    defaultDensity: 'standard',
    allowedContainerTypesByZone: { modalSurface: ['surfaceHost'] },
    supportsSurfaces: ['modal', 'popup', 'previewPane'],
    rules: ['Only use as a modal route or embedded modal composition.'],
  },
};
