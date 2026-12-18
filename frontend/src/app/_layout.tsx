// Wraps the whole app: loads fonts, sets up data fetching, and defines the screen stack.
import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from 'expo-splash-screen';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { colors } from '@/theme/theme';

// Keep the splash screen visible until fonts are ready (avoids a flash of wrong fonts)
SplashScreen.preventAutoHideAsync();

// One shared client that caches data from the backend for every screen
const queryClient = new QueryClient();

export default function RootLayout() {
  // Load the fonts named in src/theme/theme.ts
  const [fontsLoaded] = useFonts({ Inter_400Regular, Inter_600SemiBold, Inter_700Bold, SpaceGrotesk_700Bold });

  // Hide the splash screen once fonts finish loading
  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;    // show nothing (splash stays up) until ready

  return (
    <QueryClientProvider client={queryClient}>
      {/* Light status bar icons, because the app background is dark */}
      <StatusBar style="light" />
      {/* A Stack shows one screen on the top of another, with a back gesture */}
      <Stack 
        screenOptions={{
          headerShown: false,     // each screen draws its own header
          contentStyle: { backgroundColor: colors.bg },   // dark background every screen
          animation: 'slide_from_right',
        }}
      > 
        <Stack.Screen name="(tabs)" />
        {/* No swipe-back while a video is being scanned */}
        <Stack.Screen name="scanning" options={{ gestureEnabled: false }} /> 
      </Stack>
    </QueryClientProvider>
    );
}