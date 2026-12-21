import ComingSoon from "@/components/ComingSoon";

export default function LoginScreen() {
    return <ComingSoon title="Log in" links={[{ label: 'Log in', href: '/' , label: 'Sign up', href: '/onboarding' }]}/>;
}