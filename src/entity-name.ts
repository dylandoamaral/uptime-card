import { HomeAssistant } from 'custom-card-helpers';
import { HassEntity } from 'home-assistant-js-websocket';

/**
 * `hass.formatEntityName` only resolves an entity's name from its registry
 * context from HA 2026.4. Earlier versions expose the same helper with an
 * incompatible signature, so a version check is needed - and a hass can report a
 * recent version without carrying the helper at all (a test harness, or one that
 * has not finished initialising), so both conditions are checked.
 */
const supportsEntityNames = (hass: HomeAssistant | undefined): boolean => {
  if (!hass || typeof (hass as { formatEntityName?: unknown }).formatEntityName !== 'function') {
    return false;
  }
  const [major, minor] = (hass.config?.version ?? '').split('.', 2);
  return Number(major) > 2026 || (Number(major) === 2026 && Number(minor) >= 4);
};

/**
 * Resolves an entity's display name from its registry context (entity, device,
 * area, floor), so it matches what the built-in cards show. Falls back to the
 * friendly name on Home Assistant versions without that support.
 */
export const computeEntityName = (hass: HomeAssistant | undefined, stateObj: HassEntity | undefined): string => {
  if (!stateObj) return '';
  if (supportsEntityNames(hass)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (hass as any).formatEntityName(stateObj) || '';
  }
  return stateObj.attributes?.friendly_name ?? '';
};

/**
 * `formatEntityName` resolves against the entity/device/area/floor registries,
 * and HA swaps the real formatter in asynchronously once translations load.
 * Neither shows up as an entity state change, so without this a rename (or that
 * swap) leaves the title stale until an unrelated update forces a render.
 */
const NAME_SOURCES = ['formatEntityName', 'entities', 'devices', 'areas', 'floors'] as const;

export const entityNamesChanged = (oldHass: HomeAssistant | undefined, newHass: HomeAssistant | undefined): boolean => {
  if (!oldHass || !newHass) return false;
  const before = (oldHass as unknown) as Record<string, unknown>;
  const after = (newHass as unknown) as Record<string, unknown>;
  return NAME_SOURCES.some(key => before[key] !== after[key]);
};
