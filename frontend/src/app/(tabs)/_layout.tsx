// The bottom tab bar shown on Home, Upload, Record and Profile.
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '@/theme/theme';

// Makes the icon for one tab. The tab bar tells us which color and size to draw it.
// "as string": the tab bar's color type also allows null, which the icon doesn't accept.
const tabIcon = 
    (name: keyof typeof Ionicons.glyphMap ) => 
    ({ color, size }: { color: unknown; size: number}) => <Ionicons name= {name} color={color as string} size={size} />

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: { backgroundColor: '#0E120F', borderTopColor: '#1E251E' },
                tabBarActiveTintColor: colors.accent,       // lime for the selected tab
                tabBarInactiveTintColor: colors.muted,      // grey for the others
                tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 12 },
            }}
        >
            {/* "name" must match the file name in this folder, without .tsx */}
            <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon('trophy-outline') }} />
            <Tabs.Screen name="upload" options={{ title: 'Upload', tabBarIcon: tabIcon('cloud-upload-outline') }} />
            <Tabs.Screen 
                name="record"
                options={{
                    title: 'Record',
                    tabBarIcon: tabIcon('camera-outline'),
                    tabBarStyle: { display: 'none' },       // the camera uses the full screen
                }}
            />
            <Tabs.Screen name="Profile" options={{ title: 'Profile', tabBarIcon: tabIcon('person-outline') }} />
        </Tabs>
    );
}