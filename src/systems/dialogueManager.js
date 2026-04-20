import { Story } from 'inkjs';
import { romanceSystem } from './romanceSystem.js';
import { storyFlags } from './storyFlags.js';

export class DialogueManager {
  constructor() {
    this.story = null;
  }

  async loadStory(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Failed to load story ${path}: ${res.status}`);
    const json = await res.json();
    this.story = new Story(json);
    this._bindExternals();
  }

  _bindExternals() {
    this.story.BindExternalFunction('change_affinity', (character, delta) => {
      romanceSystem.changeAffinity(character, delta);
    });
    this.story.BindExternalFunction('set_flag', (flag, value) => {
      storyFlags.set(flag, value);
    });
    this.story.BindExternalFunction('get_flag', (flag) => storyFlags.get(flag) ?? 0);
    this.story.BindExternalFunction('get_affinity', (character) =>
      romanceSystem.getAffinity(character),
    );
  }

  continueStory() {
    if (!this.story) return { lines: [], choices: [] };
    const lines = [];
    while (this.story.canContinue) {
      lines.push(this.story.Continue());
    }
    return { lines, choices: this.story.currentChoices };
  }

  chooseChoice(index) {
    if (!this.story) return;
    this.story.ChooseChoiceIndex(index);
  }

  saveState() {
    return this.story ? this.story.state.ToJson() : null;
  }

  loadState(json) {
    if (this.story && json) this.story.state.LoadJson(json);
  }
}

export const dialogueManager = new DialogueManager();
