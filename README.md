# Play to Speak | ألعب لأتكلم

**Play to Speak (ألعب لأتكلم)** is an Arabic-first web platform for a speech and language support center dedicated to children. It presents the center's services, helps families explore speech and language support options, and introduces a play-based approach to learning and communication.

The platform brings together information for parents, child-focused learning games, and dedicated dashboard interfaces in a friendly, right-to-left Arabic experience.

<p align="center">
  <img src="public/logo.png" alt="Play to Speak logo" width="150" />
</p>

<p align="center">
  <a href="https://play-to-speak.vercel.app">Live Website</a>
  ·
  <a href="https://github.com/MaherNedjmou/play-to-speak">GitHub Repository</a>
</p>

## Overview

Play to Speak is designed around the idea that children can develop communication skills through supportive guidance, engaging activities, and play.

The website introduces the center, its services, and its approach to helping children with speech, language, and communication challenges. It also provides child and administrator dashboard interfaces, with a dedicated area for educational games.

## Main Features

### Public Website

- Arabic-first interface with right-to-left (RTL) layout.
- Homepage introducing the center and its mission.
- About page describing the center's vision and approach.
- Services page presenting speech and language support services.
- Contact page and registration flow for families.
- Responsive layouts and animated interface elements.

### Speech and Language Support

The services presented on the website include:

- Speech and articulation difficulties.
- Delayed speech and language development.
- Language and communication difficulties.
- Stuttering.
- Support for children with autism and Down syndrome.
- Cleft lip and cleft palate-related support.
- Individual and group sessions.
- Parent guidance and home-practice support.

*The website is an informational platform; it does not replace assessment or treatment by qualified healthcare and speech-language professionals.*

### Play-Based Learning

The platform presents educational activities designed to make practice more engaging for children, including:

- Speech and pronunciation activities.
- Memory and thinking games.
- Language and vocabulary activities.
- Creative activities such as drawing, music, and storytelling.

The games area includes experiences such as:

- **Bunny Adventure (مغامرة أرنوبة)**
- **Parrot Toto and Mimi (الببغاء توتو وميمي يتعلمان معًا)**
- **Say It Right (قلها صح)**
- **Spelling Bee (مسابقة التهجئة)**
- **Grammar Quest (مغامرة القواعد)**
- **Vocabulary Builder (بناء المفردات)**

### Child Dashboard

- Child welcome dashboard.
- Child profile overview.
- Recent games section.
- Access to the games library.
- Encouraging messages to motivate continued practice.

### Admin Dashboard

- Overview cards for children and registration activity.
- Recent notifications interface.
- Quick actions to add a child and access child records.
- Dedicated area for managing children and registration requests.

> **Implementation note:** Some dashboard values, child profiles, and notification entries currently use sample data in the frontend. The repository should be treated as a project implementation/demo, not as a production clinical record or appointment-management system.

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) 16 | React framework and application routing |
| [React](https://react.dev/) 19 | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) 4 | Styling and responsive layouts |
| [Framer Motion](https://motion.dev/) | Animations and transitions |
| [Lucide React](https://lucide.dev/) | Interface icons |

## Project Structure

```text
play-to-speak/
├── app/
│   ├── (site)/                 # Public website pages
│   │   ├── about/
│   │   ├── contact/
│   │   ├── games/
│   │   ├── login/
│   │   ├── register/
│   │   └── services/
│   ├── (dashboard)/            # Child dashboard
│   │   └── dashboard/
│   │       ├── games/
│   │       └── profile/
│   ├── (admin)/                 # Admin dashboard
│   │   └── admin/
│   │       ├── kids/
│   │       └── reports/
│   ├── components/              # Shared UI components
│   ├── sections/                # Homepage and page sections
│   └── globals.css
├── public/
│   ├── games/                   # Game assets
│   ├── logo.png
│   ├── logo_mini.png
│   ├── hero_kids.png
│   ├── child_banner.png
│   ├── games_banner.png
│   ├── services_banner.png
│   └── ...
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (compatible with the project's Next.js version)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/MaherNedjmou/play-to-speak.git
   cd play-to-speak
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with Turbopack |
| `npm run build` | Build the application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Design

The interface is designed primarily for Arabic-speaking families and children:

- **Arabic-first experience:** Arabic content and right-to-left page direction.
- **Child-friendly presentation:** colorful illustrations, rounded cards, and approachable visual elements.
- **Play-based identity:** games and interactive activities are part of the platform's learning approach.
- **Responsive UI:** layouts adapt to different screen sizes.

## Deployment

The project is deployed on Vercel:

**Live website:** https://play-to-speak.vercel.app

## Author

**Maher Nedjem Eddine Saad Azzem**

- GitHub: [@MaherNedjmou](https://github.com/MaherNedjmou)
- Portfolio: [maher-nedjmou.vercel.app](https://maher-nedjmou.vercel.app)
