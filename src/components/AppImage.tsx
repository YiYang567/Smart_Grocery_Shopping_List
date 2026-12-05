import { Image, StyleSheet, View } from "react-native";

type AppImageProps = {
  source: any;
  width?: number;
  height?: number;
  borderRadius?: number;
  resizeMode?: "cover" | "contain" | "stretch" | "center";
};

export default function AppImage({
  source,
  width = 300,
  height = 180,
  borderRadius = 12,
  resizeMode = "cover",
}: AppImageProps) {
  return (
    <View>
      <Image
        source={source}
        style={[
          styles.image,
          {
            width,
            height,
            borderRadius,
          },
        ]}
        resizeMode={resizeMode}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    overflow: "hidden",
  },
});