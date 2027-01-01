// One place for the Jugglr.lol design values. Import these in every screen:
// import { colors, fonts, space, radius } from '@/theme/theme';

// Colors taken from the design canvas
export const colors = {
    bg: '#0A0D0B',              // app background (near black)
    card: '#141914',            // cards, inputs, tab bar
    cardDim: '#111611',         // quieter cards (leaderboard rows 5+)
    border: '#232A23',          // thin borders around cards
    borderStrong: '#2C352C',    // outlined buttons
    text: '#F2F5EE',            // main text
    muted: '#9BA597',           // secondary text, labels
    accent: '#C8FF4D',          // lime: buttons, highlights, your rank
    accentDim: '#1A2414',       // dark lime background for "good news" cards
    onAccent: '#0A0D0B',        // test placed on top of the lime accent
    gold: '#FFC24B',            // rank 1 glow
    silver: '#C9D1D9',          // rank 2 glow
    bronze: '#E08A4F',          // rank 3 glow
    danger: '#FF8A7A',          // log out, errors
    coffee: '#FFDD00',          // Bye me a coffee button
};

// Font names must match the ones loaded in src/app/_layout.tsx
export const fonts = {
    heading: 'SpaceGrotesk_700Bold',    // logo, big numbers, titles
    body: 'Inter_400Regular',           // normal text
    semibold: 'Inter_600SemiBold',      // labels, buttons
    bold: 'Inter_700Bold',              // names, strong buttons
};

// Spacing scale in pixels, so gaps stay consistent across screens
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 };

// Corner rounding used in the design
export const radius = { sm: 10, md: 14, lg: 16, xl: 24, round: 999 };

// Glow color for the top 4 leaderboard rows (index 0 = rank 1)
export const rankGlow = [colors.gold, colors.silver, colors.bronze, colors.accent];