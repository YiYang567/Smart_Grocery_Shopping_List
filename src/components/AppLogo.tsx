import { Image, StyleSheet, View } from "react-native";

interface AppLogoProps {
  size?: number;
}

export default function AppLogo({
  size = 100,
}: AppLogoProps) {
  return (
    <View style={styles.container}>
      <Image
        accessibilityLabel="Cart logo"
        source={require("../../assets/images/cart-logo-1.png")}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});