import { SCENE_IDS } from './markers';

/**
 * English narration bundled with the app (public/scenes/tuduc/narration/en).
 * Used when the language is EN and the guided tour document in Firestore only
 * has the Vietnamese audioUrl.
 *
 * Keys: scene id -> narration slot ('intro', 'completion' or a stepId).
 * Script: tuduc-narration-en-tts.md (project files, no Vietnamese names), voiced with Kokoro TTS (voice af_heart).
 */
const TU_DUC_EN = '/scenes/tuduc/narration/en';

export const BUNDLED_NARRATION_EN: Record<string, Record<string, string>> = {
  [SCENE_IDS.TU_DUC]: {
    intro: `${TU_DUC_EN}/intro.mp3`,
    'inspect-column': `${TU_DUC_EN}/inspect-column.mp3`,
    'inspect-stele': `${TU_DUC_EN}/inspect-stele.mp3`,
    'view-stele-heading': `${TU_DUC_EN}/view-stele-heading.mp3`,
    'view-stele-base': `${TU_DUC_EN}/view-stele-base.mp3`,
    completion: `${TU_DUC_EN}/completion.mp3`,
  },
};
