import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { BUNDLED_NARRATION_EN } from '../../constants/narration';
import { useAudioStore } from '../../store/useAudioStore';
import { type GuidedNarration as Narration, useGuidedTourStore } from '../../store/useGuidedTourStore';

/**
 * Picks the narration file for the current language.
 * - VI: the plain audioUrl, or audioUrl.vi.
 * - EN: audioUrl.en from Firestore, else the English file bundled with the app.
 *   If neither exists, nothing plays, so EN users never hear the Vietnamese voice.
 */
function resolveNarrationUrl(narration: Narration, language: string): string | null {
  const { audio, sceneId, slot } = narration;
  if (language.startsWith('en')) {
    const firestoreEn = typeof audio === 'object' ? audio.en : undefined;
    return firestoreEn || BUNDLED_NARRATION_EN[sceneId]?.[slot] || null;
  }
  return (typeof audio === 'string' ? audio : audio.vi) || null;
}

export function GuidedNarration() {
  const { i18n } = useTranslation();
  const narration = useGuidedTourStore((state) => state.narration);
  const setNarrating = useAudioStore((state) => state.setNarrating);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playedNarrationIdRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.onplay = () => setNarrating(true);
    audio.onpause = () => setNarrating(false);
    audio.onended = () => setNarrating(false);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeAttribute('src');
      audioRef.current = null;
      setNarrating(false);
    };
  }, [setNarrating]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!narration) {
      audio.pause();
      playedNarrationIdRef.current = null;
      return;
    }

    // When only the language changed, switch voices only if this narration is still playing.
    const isSameNarration = playedNarrationIdRef.current === narration.id;
    if (isSameNarration && (audio.paused || audio.ended)) return;
    playedNarrationIdRef.current = narration.id;

    const url = resolveNarrationUrl(narration, i18n.language);
    if (!url) {
      audio.pause();
      return;
    }

    audio.src = url;
    audio.play().catch((error) => console.error('[GuidedNarration] Could not play narration.', error));
  }, [narration, i18n.language]);

  return null;
}
