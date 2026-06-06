<div align="center">

# 🤖 Joke Teller

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

_Your friendly robot companion that tells programming jokes — in three languages!_

</div>

## 📖 About

Joke Teller is a fun and interactive web app where a robot tells you random programming jokes out loud. Powered by the Joke API and the Voice RSS text-to-speech API, you can listen to jokes in English, Spanish, or German with just a click of a button.

## ✨ Features

- 🎙️ Text-to-speech joke narration via Voice RSS API
- 😂 Random programming jokes fetched from Joke API
- 🌍 Language selection: English, Spanish, and German
- 🔞 Content filtering (no NSFW, racist, political, or explicit jokes)
- 📱 Responsive layout for mobile and desktop

## 🚀 Demo

![Joke Teller Screenshot](screenshot.png)

⛓️‍💥 [Live Demo](https://pmbfsa.github.io/joke-teller)

## 🏁 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- A [Voice RSS API key](https://www.voicerss.org/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/pmbfsa/joke-teller.git
   cd joke-teller
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root of the project and add your Voice RSS API key:

   ```env
   VITE_VOICERSS_KEY=your_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. To build for production:
   ```bash
   npm run build
   ```

## 🛠️ Built With

| Technology                                 | Description                           |
| ------------------------------------------ | ------------------------------------- |
| HTML5                                      | Markup structure of the application   |
| CSS3                                       | Styling and responsive layout         |
| JavaScript Vanilla                         | Application logic and API integration |
| Vite                                       | Build tool and development server     |
| [Joke API](https://jokeapi.dev/)           | Source of random programming jokes    |
| [Voice RSS API](https://www.voicerss.org/) | Text-to-speech conversion             |

## 📁 Project Structure

```
joke-teller/
├── docs/                   # Deploy files (GitHub Pages)
├── public/
│   └── favicon.png
├── src/
│   ├── assets/
│   │   └── robot.gif
│   ├── lib/
│   │   └── voicerss-tts.min.js   # Voice RSS SDK
│   ├── styles/
│   │   └── style.css
│   └── main.js
├── index.html
├── package.json
├── screenshot.png
└── vite.config.js
```

## 📄 License

This project is licensed under the **GNU General Public License v3.0**. See the [LICENSE](LICENSE) file for details.
