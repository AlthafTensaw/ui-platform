/**
 * Page Composition Validator — Recommendation #7.
 * Validates compositions against archetype rules at page init.
 */
import { layoutArchetypes, type LayoutArchetypeId, type ZoneId } from '../archetypes/layoutArchetypes';
import type { PageCompositionDefinition, ContainerInstanceDefinition } from '../pages/pageCompositionTypes';

export interface ValidationError {
  rule: string;
  message: string;
  context?: Record<string, unknown>;
}

export function validatePageComposition(composition: PageCompositionDefinition): ValidationError[] {
  const errors: ValidationError[] = [];
  const archetype = layoutArchetypes[composition.layoutArchetypeId as LayoutArchetypeId];

  if (!archetype) {
    errors.push({
      rule: 'ARCHETYPE_EXISTS',
      message: `Unknown archetype: "${composition.layoutArchetypeId}"`,
    });
    return errors;
  }

  // Check required zones
  for (const zone of archetype.requiredZones) {
    const surfaceZones: ZoneId[] = ['modalSurface', 'assistantSurface', 'chatSurface'];
    if (surfaceZones.includes(zone)) continue; // surfaces checked separately
    if (!composition.zones[zone]?.length) {
      errors.push({
        rule: 'REQUIRED_ZONE',
        message: `Required zone "${zone}" is empty or missing.`,
        context: { zone, archetype: composition.layoutArchetypeId },
      });
    }
  }

  // Check no disallowed zones
  for (const zone of Object.keys(composition.zones) as ZoneId[]) {
    if (!archetype.allowedZones.includes(zone)) {
      errors.push({
        rule: 'DISALLOWED_ZONE',
        message: `Zone "${zone}" is not allowed in archetype "${composition.layoutArchetypeId}".`,
        context: { zone },
      });
    }
  }

  // Check container types per zone
  for (const [zone, containers] of Object.entries(composition.zones) as [ZoneId, ContainerInstanceDefinition[]][]) {
    const allowedTypes = archetype.allowedContainerTypesByZone[zone];
    if (!allowedTypes) continue;

    for (const container of containers) {
      if (!allowedTypes.includes(container.containerType)) {
        errors.push({
          rule: 'CONTAINER_TYPE',
          message: `Container type "${container.containerType}" not allowed in zone "${zone}" for archetype "${composition.layoutArchetypeId}".`,
          context: { zone, containerId: container.containerId, containerType: container.containerType },
        });
      }
    }
  }

  // Archetype-specific rules
  if (composition.layoutArchetypeId === 'threePanelWorkspaceWithTabs') {
    const rightContainers = composition.zones.rightPanel ?? [];
    if (rightContainers.length !== 1 || rightContainers[0]?.containerType !== 'tabs') {
      errors.push({
        rule: 'RIGHT_PANEL_TABS',
        message: 'threePanelWorkspaceWithTabs requires exactly one tabs container in rightPanel.',
      });
    }
  }

  if (composition.layoutArchetypeId === 'tabbedDetailPage') {
    const mainContainers = composition.zones.mainPanel ?? [];
    if (mainContainers.length !== 1 || mainContainers[0]?.containerType !== 'tabs') {
      errors.push({
        rule: 'MAIN_PANEL_TABS',
        message: 'tabbedDetailPage requires exactly one tabs container in mainPanel.',
      });
    }
  }

  return errors;
}
