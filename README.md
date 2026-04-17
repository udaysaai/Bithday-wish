# Interactive Birthday Card

A beautiful, responsive, and interactive birthday card web application built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Features

- **Personalized Birthday Card**: Enter the name of the birthday person to create a personalized card.
- **Interactive Card Opening**: Click on the card to open it with a smooth animation.
- **Blow Out Candles**: Use your microphone to blow out the candles on the birthday cake.
- **Age Counter**: See the exact age in years, days, hours, minutes, and seconds.
- **Memory Tree**: View special memories displayed in a beautiful animated tree.
- **Confetti Celebration**: Enjoy a confetti animation when the candles are blown out.
- **Responsive Design**: Works on all devices - desktop, tablet, and mobile.

## Getting Started

### Prerequisites

- Node.js 14.0 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/birthday-card.git
cd birthday-card
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Usage

1. Enter the name of the birthday person on the first screen.
2. Click on the card to open it.
3. Allow microphone access when prompted.
4. Blow into your microphone to blow out the candles.
5. Enjoy the confetti celebration and explore the age counter and memory tree.

## Customization

### Adding Custom Memories

To add custom memories, edit the `memories` array in the `src/components/MemoryTree.tsx` file:

```typescript



const memories = [
  {
    id: 1,
    text: "Your custom memory text here",
    image: "/images/your-image.jpg" 
  },
  // Add more memories...
];
```

### Adding Images

Place your memory images in the `public/images` directory.

### Adding Custom Sounds

Place your sound files in the `public/sounds` directory and update the audio file path in `src/components/BirthdayCard.tsx`.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP](https://greensock.com/gsap/)
- [React Confetti](https://github.com/alampros/react-confetti)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. 
