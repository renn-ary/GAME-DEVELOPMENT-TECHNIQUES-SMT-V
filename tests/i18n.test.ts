import { afterEach, describe, expect, it, vi } from 'vitest';
import { GameSession } from '../src/core/GameSession';
import { sanitizeSettings } from '../src/core/Settings';
import { getDictionary, getLanguage, hasTranslation, onLanguageChange, setLanguage, t } from '../src/i18n';
import { doorPrompt, useDoor, useInteractable } from '../src/interaction/InteractionLogic';
import { ItemDatabase } from '../src/inventory/ItemDatabase';
import { DOCUMENTS } from '../src/progression/content/documents';
import { getAnswerLines, getEndingText, getIntroCards } from '../src/progression/content/endings';
import { OBJECTIVES } from '../src/progression/content/objectives';
import { LEVEL } from '../src/world/levels';

describe('i18n localization', () => {
  afterEach(() => {
    setLanguage('id');
  });

  it('defaults to Indonesian and switches languages immediately', () => {
    expect(getLanguage()).toBe('id');
    expect(t('menu.new')).toBe('Permainan Baru');

    const listener = vi.fn();
    const off = onLanguageChange(listener);
    setLanguage('en');
    expect(getLanguage()).toBe('en');
    expect(t('menu.new')).toBe('New Game');
    expect(listener).toHaveBeenCalledWith('en');

    off();
    setLanguage('id');
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('keeps old settings compatible and defaults to Indonesian', () => {
    const legacy = sanitizeSettings({ mouseSensitivity: 1.5, quality: 'medium' });
    expect(legacy.language).toBe('id');
    expect(legacy.mouseSensitivity).toBe(1.5);
    expect(legacy.quality).toBe('medium');

    const english = sanitizeSettings({ language: 'en' });
    expect(english.language).toBe('en');
  });

  it('has identical, non-empty keys in both ID and EN dictionaries', () => {
    const idDict = getDictionary('id');
    const enDict = getDictionary('en');
    const idKeys = Object.keys(idDict).sort();
    const enKeys = Object.keys(enDict).sort();

    expect(idKeys).toEqual(enKeys);
    for (const key of idKeys) {
      expect(idDict[key].trim().length, `ID key ${key} is empty`).toBeGreaterThan(0);
      expect(enDict[key].trim().length, `EN key ${key} is empty`).toBeGreaterThan(0);
    }
  });

  it('covers all objectives, items, documents, rooms, doors, and interactables in both languages', () => {
    for (const id of Object.keys(OBJECTIVES)) {
      expect(hasTranslation(`objective.${id}`, 'id')).toBe(true);
      expect(hasTranslation(`objective.${id}`, 'en')).toBe(true);
    }

    for (const item of ItemDatabase.all) {
      expect(hasTranslation(`item.${item.id}.name`, 'id')).toBe(true);
      expect(hasTranslation(`item.${item.id}.name`, 'en')).toBe(true);
      expect(hasTranslation(`item.${item.id}.description`, 'id')).toBe(true);
      expect(hasTranslation(`item.${item.id}.description`, 'en')).toBe(true);
    }

    for (const docId of Object.keys(DOCUMENTS)) {
      expect(hasTranslation(`document.${docId}.title`, 'id')).toBe(true);
      expect(hasTranslation(`document.${docId}.source`, 'id')).toBe(true);
      expect(hasTranslation(`document.${docId}.body`, 'id')).toBe(true);
      expect(hasTranslation(`document.${docId}.title`, 'en')).toBe(true);
      expect(hasTranslation(`document.${docId}.source`, 'en')).toBe(true);
      expect(hasTranslation(`document.${docId}.body`, 'en')).toBe(true);
    }

    for (const room of LEVEL.rooms) {
      expect(hasTranslation(`room.${room.id}`, 'id'), `room.${room.id} id`).toBe(true);
      expect(hasTranslation(`room.${room.id}`, 'en'), `room.${room.id} en`).toBe(true);
      for (const def of room.interactables) {
        if (def.kind !== 'post' && def.kind !== 'recorder') {
          expect(hasTranslation(`interactable.${def.id}.prompt`, 'id'), `interactable.${def.id}.prompt id`).toBe(true);
          expect(hasTranslation(`interactable.${def.id}.prompt`, 'en'), `interactable.${def.id}.prompt en`).toBe(true);
        }
        if (def.deniedText) {
          expect(hasTranslation(`interactable.${def.id}.denied`, 'id'), `interactable.${def.id}.denied id`).toBe(true);
          expect(hasTranslation(`interactable.${def.id}.denied`, 'en'), `interactable.${def.id}.denied en`).toBe(true);
        }
        if (def.kind === 'examine') {
          expect(hasTranslation(`interactable.${def.id}.text`, 'id'), `interactable.${def.id}.text id`).toBe(true);
          expect(hasTranslation(`interactable.${def.id}.text`, 'en'), `interactable.${def.id}.text en`).toBe(true);
        }
      }
    }

    for (const door of LEVEL.doors) {
      expect(hasTranslation(`door.${door.id}.name`, 'id'), `door.${door.id}.name id`).toBe(true);
      expect(hasTranslation(`door.${door.id}.name`, 'en'), `door.${door.id}.name en`).toBe(true);
      if (door.lock.type !== 'none') {
        expect(hasTranslation(`door.${door.id}.lockText`, 'id'), `door.${door.id}.lockText id`).toBe(true);
        expect(hasTranslation(`door.${door.id}.lockText`, 'en'), `door.${door.id}.lockText en`).toBe(true);
      }
      if (door.sealedText) {
        expect(hasTranslation(`door.${door.id}.sealedText`, 'id'), `door.${door.id}.sealedText id`).toBe(true);
        expect(hasTranslation(`door.${door.id}.sealedText`, 'en'), `door.${door.id}.sealedText en`).toBe(true);
      }
    }
  });

  it('supports parameter interpolation and bilingual gameplay text without altering game state', () => {
    const session = new GameSession(LEVEL);
    const door = session.door('d_entrance')!;

    setLanguage('id');
    expect(t('inventory.slots', { count: 6 })).toBe('6 slot');
    expect(session.objectives.text).toContain('Masuk ke dalam');
    expect(doorPrompt(session, door, 'forecourt')).toContain('Buka');
    expect(DOCUMENTS.signal_log.body).toContain('OTORITAS RELAY ALPEN');
    expect(getIntroCards()[0].small).toContain('Otoritas Relay Alpen');
    expect(getEndingText('silence').title).toBe('Akhir: Keheningan');
    expect(getAnswerLines()[0]).toBe('Ini Ilse Marek, di Hollin Ridge.');

    setLanguage('en');
    expect(t('inventory.slots', { count: 6 })).toBe('6 slots');
    expect(session.objectives.text).toContain('Get inside');
    expect(doorPrompt(session, door, 'forecourt')).toContain('Open');
    expect(DOCUMENTS.signal_log.body).toContain('ALPINE RELAY AUTHORITY');
    expect(getIntroCards()[0].small).toContain('Alpine Relay Authority');
    expect(getEndingText('silence').title).toBe('Ending: Silence');
    expect(getAnswerLines()[0]).toBe('This is Ilse Marek, at Hollin Ridge.');

    // Door & interactable logic preserves IDs and state regardless of language
    expect(useDoor(session, door, 'forecourt').type).toBe('door-opened');
    const monolith = LEVEL.rooms[0].interactables[0];
    const outcome = useInteractable(session, monolith);
    expect(outcome.type).toBe('examined');
  });
});
