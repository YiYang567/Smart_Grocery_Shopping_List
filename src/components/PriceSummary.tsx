import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "../context/themeContext";
import { sharedStyles } from "../styles/sharedStyles";

type SummaryItem = {
  estimatedPrice: number;
  isPurchased: boolean;
};

type PriceSummaryProps = {
  items: SummaryItem[];
};

export default function PriceSummary({ items }: PriceSummaryProps) {
  const { colors } = useTheme();

  // Convert each subtotal to cents before adding.
  const totalCents = items.reduce(
    (sum, item) => sum + Math.round(item.estimatedPrice * 100),
    0,
  );

  const purchasedCents = items.reduce(
    (sum, item) =>
      item.isPurchased ? sum + Math.round(item.estimatedPrice * 100) : sum,
    0,
  );

  const remainingCents = totalCents - purchasedCents;

  const formatPrice = (cents: number) => `€${(cents / 100).toFixed(2)}`;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <Text style={[styles.heading, { color: colors.text }]}>
        Price summary
      </Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: colors.mutedText }]}>
          Purchased
        </Text>
        <Text style={[sharedStyles.buttonText, { color: colors.text }]}>
          {formatPrice(purchasedCents)}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={[styles.label, { color: colors.mutedText }]}>
          Remaining
        </Text>
        <Text style={[sharedStyles.buttonText, { color: colors.primary }]}>
          {formatPrice(remainingCents)}
        </Text>
      </View>

      <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
        <Text style={[styles.total, { color: colors.text }]}>
          Estimated total
        </Text>
        <Text style={[styles.total, { color: colors.text }]}>
          {formatPrice(totalCents)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    flexShrink: 1,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 2,
  },
  total: {
    fontSize: 16,
    fontWeight: "bold",
    flexShrink: 1,
  },
});
