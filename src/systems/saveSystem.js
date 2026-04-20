import { get, set, del, keys } from 'idb-keyval';

const SAVE_KEY = (slot) => `nocturne.save.slot.${slot}`;
const SCHEMA_VERSION = 1;

export class SaveSystem {
  async saveGame(slot, bundle = {}) {
    const data = {
      schemaVersion: SCHEMA_VERSION,
      timestamp: Date.now(),
      player: bundle.playerState?.serialize() ?? null,
      romance: bundle.romanceSystem?.serialize() ?? null,
      flags: bundle.storyFlags?.serialize() ?? null,
      area: bundle.gameState?.currentAreaId ?? null,
      position: bundle.gameState?.playerPosition ?? null,
      storyState: bundle.dialogueManager?.saveState() ?? null,
    };
    await set(SAVE_KEY(slot), data);
    return data;
  }

  async loadGame(slot) {
    return (await get(SAVE_KEY(slot))) ?? null;
  }

  async deleteSave(slot) {
    await del(SAVE_KEY(slot));
  }

  async listSlots() {
    const all = await keys();
    return all
      .filter((k) => typeof k === 'string' && k.startsWith('nocturne.save.slot.'))
      .map((k) => Number(k.split('.').pop()))
      .filter(Number.isFinite);
  }
}

export const saveSystem = new SaveSystem();
