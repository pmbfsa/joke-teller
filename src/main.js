import './styles/style.css';
import voiceRSS from './lib/voicerss-tts.min.js';

const button = document.getElementById('button');
const audioElement = document.getElementById('audio');
const languageElement = document.getElementById('language');

function toogleButtonState() {
  button.disabled = !button.disabled;
}

// Get a joke from JOKE API
async function getJoke() {
  let joke = '';
  const apiUrl = `https://v2.jokeapi.dev/joke/Programming?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&lang=${languageElement.value}`;

  try {
    toogleButtonState();

    const response = await fetch(apiUrl);

    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);

    const data = await response.json();

    if (data.setup) {
      joke = `${data.setup} ... ${data.delivery}`;
    } else {
      joke = data.joke;
    }

    tellMe(joke);
  } catch (error) {
    toogleButtonState();
    console.log(error);
  }
}

// Transform text to speech using Voice RSS API
function tellMe(text) {
  const langSuffix = { en: 'us', es: 'es', de: 'de' };
  const lang = languageElement.value;

  voiceRSS.speech(
    {
      key: import.meta.env.VITE_VOICERSS_KEY,
      src: text,
      hl: `${lang}-${langSuffix[lang]}`,
      r: 0,
      c: 'mp3',
      f: '44khz_16bit_stereo',
      ssml: false,
    },
    audioElement,
  );
}

function changeButtonTextLanguage() {
  switch (languageElement.value) {
    case 'en':
      button.textContent = 'Tell me a joke!';
      break;
    case 'es':
      button.textContent = '¡Cuéntame un chiste!';
      break;
    case 'de':
      button.textContent = 'Erzähl mir einen Witz!';
      break;
  }
}

// Event listeners
button.addEventListener('click', getJoke);
audioElement.addEventListener('ended', toogleButtonState);
languageElement.addEventListener('change', changeButtonTextLanguage);
