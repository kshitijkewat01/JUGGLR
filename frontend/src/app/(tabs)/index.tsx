// Leaderboard (home) . For now, a placeholder with links to test navigation. 
import ComingSoon from "@/components/ComingSoon";

export default function HomeScreen() {
    return (
        <ComingSoon 
            title="Leaderboard"
            links={[
                { label: 'Login', href: '/login' },
                { label: 'Onboarding', href: '/onboarding' },
                { label: 'Settings', href: '/settings' },
                { label: 'Player: Leo', href: '/player/leo' },      // [id] = "leo"
            ]}
        />
    );
}