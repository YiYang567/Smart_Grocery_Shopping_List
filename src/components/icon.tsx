import { SymbolView, type SymbolViewProps } from "expo-symbols";
import type { ColorValue, StyleProp, ViewStyle } from "react-native";

const icon = {
    check: { ios: "checkmark", android: "check", web: "check" },
    person: { ios: "person.fill", android: "person", web: "person" },
    email: { ios: "envelope.fill", android: "mail", web: "mail" },
    sun: {ios: "sun.max.fill", android: "light_mode", web: "light_mode" },
    moon: {ios: "moon.fill", android: "dark_mode", web: "dark_mode" },
    globe: { ios: "globe", android: "language", web: "language" },
    home: { ios: "house.fill", android: "home", web: "home" },
    list: { ios: "list.bullet", android: "list", web: "list" },
    heart: { ios: "heart.fill", android: "favorite", web: "favorite" },
    cart: { ios: "cart.fill", android: "shopping_cart", web: "shopping_cart" },
    settings: { ios: "gearshape.fill", android: "settings", web: "settings" },
    profile: { ios: "person.crop.circle.fill", android: "account_circle", web: "account_circle" },
    add: { ios: "plus", android: "add", web: "add" },
    edit: { ios: "pencil", android: "edit", web: "edit" },
    delete: { ios: "trash", android: "delete", web: "delete" },
    search: { ios: "magnifyingglass", android: "search", web: "search" },
    eye: { ios: "eye.fill", android: "visibility", web: "visibility" },
    eyeOff: { ios: "eye.slash.fill", android: "visibility_off", web: "visibility_off" },
    bell: { ios: "bell.fill", android: "notifications", web: "notifications" },
    help: { ios: "questionmark.circle.fill", android: "help", web: "help" },
    privacy: { ios: "lock.fill", android: "lock", web: "lock" },
    terms: { ios: "doc.text.fill", android: "description", web: "description" },
    back: { ios: "chevron.left", android: "arrow_back", web: "arrow_back" },
    chevron: { ios: "chevron.right", android: "chevron_right", web: "chevron_right" },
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

