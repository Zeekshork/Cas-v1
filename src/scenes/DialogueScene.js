import Phaser from 'phaser';

// DialogueScene: overlays GameScene, pauses its input, renders portraits
// and typewriter text for Ink-driven dialogue. Full implementation lands
// in Phase 4. Phase 0 has a stub so the scene is registered with Phaser.
export class DialogueScene extends Phaser.Scene {
  constructor() {
    super({ key: 'DialogueScene' });
  }

  create() {
    // TODO Phase 4:
    //   - Receive { storyPath } via this.scene.launch('DialogueScene', { ... })
    //   - dialogueManager.loadStory(storyPath)
    //   - Render portrait sprite on left, typewriter text in bottom box
    //   - Render choice buttons when story.currentChoices.length > 0
    //   - On END, this.scene.stop() and resume GameScene input
  }
}
