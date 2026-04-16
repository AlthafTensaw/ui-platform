# patient-demographics widget

Schema-driven widget for the Demographics panel, built against the Allofactor UI platform shared library.

## Files (10 + 1 patch)

| # | File | Purpose |
|---|---|---|
| 1 | `index.ts` | Barrel — exports + auto-registers via `registerWidget()` |
| 2 | `PatientDemographicsWidget.tsx` | Component — lifecycle + render states + `<SchemaForm>` |
| 3 | `PatientDemographicsWidget.module.css` | Widget-chrome styles (SchemaForm owns the grid) |
| 4 | `patientDemographics.manifest.ts` | Full `WidgetManifest` |
| 5 | `patientDemographics.types.ts` | DTOs + flat form-value shape |
| 6 | `patientDemographics.schema.ts` | `SchemaFormDefinition` — 4 sections, state select, save action |
| 7 | `patientDemographics.selectors.ts` | Memoized selectors (patientId / clinicId / permissions) |
| 8 | `patientDemographics.events.ts` | `emitPatientDemographicsSaved()`, `emitToast()` helpers |
| 9 | `patientDemographics.api.ts` | RTK Query endpoints with `ApiSuccessResponse<T>` envelope |
| 10 | `patientDemographics.hooks.ts` | `usePatientDemographicsForm()` — query + mutation + dirty + flatten/unflatten |
| — | `PATCH_eventCatalog.ts` | Instructions to add `PATIENT_DEMOGRAPHICS_SAVED` to `eventCatalog` |

## Wiring

Drop the folder into `src/widgets/patient-demographics/` and add this import to your app bootstrap (e.g. `src/app/registerWidgets.ts`):

```ts
import '@widgets/patient-demographics';
```

Add the alias to `tsconfig.json` if not already present:

```json
"paths": {
  "@widgets/*": ["src/widgets/*"]
}
```

Apply the three blocks in `PATCH_eventCatalog.ts` to `src/platform/events/eventCatalog.ts` — without this the event emission at save time will log "Unknown platform event" and fail to trigger cache invalidation.

## Architecture compliance checklist (from AI_WIDGET_GENERATION_PROMPT.md)

- [x] Every widget MUST have the 10 required files — all present
- [x] Uses `useWidgetLifecycle` with the correct param names (`widgetId`, `viewPermission`, `editPermission`)
- [x] RTK Query calls use `skip: !shouldLoad`
- [x] Events use catalog names only (`PATIENT_DEMOGRAPHICS_SAVED` is added to the catalog via the patch)
- [x] After mutation success, dispatches catalog event → `eventMiddleware` auto-invalidates `['Patients']` tag
- [x] Uses shared components: `SectionCard`, `SchemaForm`, `LoadingState`, `ErrorState`, `PermissionDeniedState`, `UnsavedChangesBanner`
- [x] Uses design tokens from `tokens.css` (no hardcoded colors/spacing)
- [x] Standard render order: `permissionDenied → empty-context → loading → error → ready`
- [x] Supports dirty state (`setWidgetDirty` / `clearWidgetDirty`)

## Design decisions

1. **Flat form values.** `SchemaForm` indexes by `field.id` strings (no nested paths). Form values are flattened (`addressStreet1`, `ecName`, …) and re-nested into the DTO in `formToPayload()` at save time.
2. **State field is a select.** The schema's `'select'` field type with `US_STATE_OPTIONS` gives a valid 2-letter state with zero custom UI. If you have a shared lookup selector (`selectStateOptions`), swap the constant for it.
3. **ZIP pattern validation** runs via `schema.validation.pattern` (`^\d{5}(-\d{4})?$`) — no new validator added to `validatorMap`.
4. **Phone fields use `type: 'phone'`** so `validatorMap.phone` runs automatically and `formatter: 'phone'` applies the `(XXX) XXX-XXXX` display format.
5. **Name field from the mockup.** The Figma row shows "Name: Patient" then "First Name: Last". Interpreted as `lastName` (first row) + `firstName` (second row) to match the visual order. If your product spec disagrees, swap labels in `patientDemographics.schema.ts`.
6. **Emergency contact is optional.** If the user leaves all 4 fields blank, `formToPayload()` sends `emergencyContact: null`. If they enter a name or phone, it gets required-validated.
7. **Dirty state is centralized.** The hook pushes `setWidgetDirty({ instanceId, reason })` to `dirtyStateSlice` so the page shell can block context changes (`PATIENT_SELECTED`, etc.) via `eventMiddleware`'s existing dirty-check flow.

## Actions identified from the image (confirmed)

| Action | Wired to | Emits |
|---|---|---|
| Load demographics | `GET /patients/{id}/demographics?clinicId=…` | — |
| Save changes | `PUT /patients/{id}/demographics?clinicId=…` | `PATIENT_DEMOGRAPHICS_SAVED`, `TOAST_REQUESTED` |
| Map-pin icon on address | **Intentionally dropped** — the `SchemaForm` text field has no affordance for inline icons. If the map-pin is required, either (a) extend `SchemaForm` with a `trailingAdornment` slot, or (b) switch this widget to `implementationMode: 'custom'` for the address row. Happy to do either — ask. |

## Backend

The zip only contained frontend. The backend FastAPI scaffolding I generated in the earlier turn (`router.py`, `schemas.py`, `service.py`, `repository.py`, `models.py`) is still mostly right — but here's what needs to change to match the frontend contract:

1. **Response must be wrapped in `ApiSuccessResponse`:**
   ```python
   {
     "success": true,
     "data": { ...PatientDemographicsDTO... },
     "meta": { "correlationId": "...", "requestId": "...", "timestamp": "..." }
   }
   ```
   If you have an envelope helper (e.g. `app.api.envelope.ok(data)`), wrap all responses through it.

2. **`clinicId` is a query parameter** (not a path prefix) — frontend sends `?clinicId=…` via `withClinicId()`. The router I generated already does this.

3. **Validation error responses** should conform to `ApiValidationErrorResponse`:
   ```python
   {
     "success": false,
     "error": { "code": "VALIDATION_ERROR", "message": "...", "fieldErrors": [...] },
     "meta": {...}
   }
   ```
   A FastAPI exception handler for `RequestValidationError` can map Pydantic errors into this shape.

4. **Send me your actual backend conventions** — a sample router/service/repository, your `Base`, your `TimestampMixin`, and your envelope helper — and I'll regenerate the backend clean, the same way I regenerated the frontend.
