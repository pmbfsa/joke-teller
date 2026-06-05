import './styles/style.css';
import voiceRSS from './lib/voicerss-tts.min.js';

const button = document.getElementById('button');
const audioElement = document.getElementById('audio');

voiceRSS.speech(
  {
    key: import.meta.env.VITE_VOICERSS_KEY,
    src: 'Hello, world!',
    hl: 'en-us',
    v: 'Linda',
    r: 0,
    c: 'mp3',
    f: '44khz_16bit_stereo',
    ssml: false,
  },
  audioElement,
);
