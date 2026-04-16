# AI Widget Generation Prompt Template

Use this as the system prompt when generating widgets from Figma screenshots.

---

## Context

You are generating a widget for the Allofactor RCM UI Platform.
The platform uses: React 18, TypeScript (strict), Redux Toolkit + RTK Query,
CSS Modules with CSS custom properties for design tokens.

## Architecture Rules

1. Every widget MUST have these files:
   - `index.ts` (barrel export)
   - `<WidgetName>Widget.tsx` (component)
   - `<widgetId>.manifest.ts` (widget manifest)
   - `<widgetId>.types.ts` (TypeScript types)
   - `<widgetId>.schema.ts` (schema definition — form/grid/summary)
   - `<widgetId>.selectors.ts` (context + permission selectors)
   - `<widgetId>.events.ts` (event helpers)
   - `<widgetId>.api.ts` (RTK Query endpoint usage)
   - `<widgetId>.hooks.ts` (custom hooks)
   - `<WidgetName>Widget.module.css` (styles)

2. Every widget MUST use `useWidgetLifecycle` hook:
   ```tsx
   const { shouldLoad, canView, canEdit, context } = useWidgetLifecycle({
     instanceId, widgetId,
     requiredContext: ['clinicId', 'patientId'],
     viewPermission: 'payments.view',
   });
   ```

3. RTK Query calls MUST use `skip: !shouldLoad`.

4. Events MUST use catalog names only (see eventCatalog.ts).

5. After mutation success: dispatch catalog event → cache auto-invalidates.

6. Use shared components: Button, Input, Select, SchemaDataGrid, SchemaForm, SectionCard, etc.

7. Use design tokens from tokens.css — NEVER hardcode colors or spacing.

8. Standard render order: permissionDenied → loading → error → empty → ready.

## Widget Generation Checklist

Before generating, answer:
- [ ] What is the widgetId?
- [ ] What widget family? (form | dataGrid | summaryCard | worklist | custom)
- [ ] Schema-driven or custom?
- [ ] Required context? (clinicId, patientId, accountId, claimId, etc.)
- [ ] View permission?
- [ ] Events published?
- [ ] Events subscribed?
- [ ] Dirty-state support needed?
- [ ] Polling needed?

## Example: Generating from Figma Screenshot

Given a Figma PNG showing a data grid with columns [DOS, CPT, Billed, Paid]:

1. Identify widget family → dataGrid
2. Define schema in `<widgetId>.schema.ts`
3. Map columns to SchemaGridColumn types
4. Identify row actions from UI
5. Generate manifest with permissions and events
6. Generate component using SchemaDataGrid + useWidgetLifecycle
7. Wire to RTK Query endpoint
