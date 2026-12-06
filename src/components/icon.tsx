import { SymbolView, type SymbolViewProps } from "expo-symbols";
import type { ColorValue, StyleProp, ViewStyle } from "react-native";

const icon = {
    check: { ios: "checkmark", android: "check", web: "check" },
    person: { ios: "person.fill", android: "person", web: "person" },
    email: { ios: "envelope.fill", android: "mail", web: "mail" },
    sun: {ios: "sun.max.fill", android: "light_mode", web: "light_mode" },
    moon: {ios: "moon.fill", android: "dark_mode", web: "dark_mode" },
    globe: { ios: "globe", android: "language", web: "language" },
} satisfies Record<string, SymbolViewProps["name"]>;

export type IconName = keyof typeof icon;

type IconProps = {
    name: IconName;
    size?: number;
    color?: ColorValue;
    style?: StyleProp<ViewStyle>;
};

export function Icon({ name, color, size = 24, style }: IconProps) {
    return <SymbolView name={icon[name]} tintColor={color} size={size} style={style} />;
}

