import {
  Image,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from "react-native";

type AppImageProps = {
  source: ImageSourcePropType;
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