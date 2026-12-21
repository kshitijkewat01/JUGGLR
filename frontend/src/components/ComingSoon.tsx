// Temporary screen: shows a title and buttons to other screens.
// Each real screen replaces it later.
import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';      // keeps content clear of the notch
import { colors, fonts, radius, space } from '@/theme/theme';

type Props = {
    title: string;                              // screen name shown in big text
    links?: { label: string; href: Href }[];    // buttons to other screens
};

export default function ComingSoon({ title, links = [] }: Props) {
    return (
        <SafeAreaView style={styles.screen}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.note}>Placeholder: real screen coming soon</Text>
            <View style={styles.links}>
                {links.map((link) => (
                    // asChild makes the Pressable itself act as the link
                    <Link key={link.label} href={link.href} asChild>
                        <Pressable style={styles.button}>
                            <Text style={styles.buttonText}>{link.label}</Text>
                        </Pressable>
                    </Link>
                ))}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.bg,
        padding: space.xl,
        gap: space.sm
    },
    title: {
        fontFamily: fonts.heading,
        fontSize: 28,
        color: colors.text,
        marginTop: space.xl 
    },
    note: {
        fontFamily: fonts.body,
        fontSize: 14,
        color: colors.muted
    },
    links: {
        marginTop: space.xl,
        gap: space.md
    },
    button: {
        height: 52,
        borderRadius: radius.lg,
        backgroundColor: colors.accent,
        alignItems: 'center',
        justifyContent: 'center'
    },
    buttonText: {
        fontFamily: fonts.bold,
        fontSize: 16,
        color: colors.onAccent
    },
});