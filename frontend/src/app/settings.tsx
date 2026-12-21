import ComingSoon from "@/components/ComingSoon";

export default function SettingsScreen() {
    return <ComingSoon title="Settings" links={[{ label: 'Log out', href: '/login' }]}/>;
}