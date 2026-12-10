import { Howl, Howler } from "howler";
import { ref, watch } from "vue";


function getSound(url: string, bg: boolean): Howl {
  return new Howl({
    src: [url],
    autoplay: bg,
    loop: bg,
    preload: true,
  });
}

const bgSound = getSound("/media/audio/app.mp3", true);
const clickSound = getSound("/media/audio/button-click.mp3", false);
const hoverSound = getSound("/media/audio/button-enter.mp3", false);
const loadingSound = getSound("/media/audio/load.mp3", false);

const soundOn = ref<boolean>(true);
const playingAudio = ref<boolean>(false);
bgSound.once("load", () => playingAudio.value = true);

export default function useAudio() {
  const toggleAudio = () => soundOn.value = !soundOn.value;
  // @ts-ignore
  watch(soundOn, (newValue: boolean) => Howler.mute(newValue));

  function playSoundEffect(sound: Howl) {
    sound.pause();
    sound.seek(0);
    sound.play();
  }

  return {
    soundOn,
    playingAudio,
    toggleAudio,
    backgroundMusic: () => playSoundEffect(clickSound),
    buttonClick: () => playSoundEffect(clickSound),
    buttonHover: () => playSoundEffect(hoverSound),
    stopBackgroundMusic: () => bgSound.pause(),
    stopButtonClick: () => clickSound.pause(),
    stopButtonHover: () => hoverSound.pause(),
  };
}
