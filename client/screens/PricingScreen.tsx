import React, { useState } from "react";
import { View, StyleSheet, Alert, Pressable, Switch } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { TextInput } from "@/components/TextInput";
import { Button } from "@/components/Button";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";
import { apiRequest } from "@/lib/query-client";
import { businessTypes, pageOptions, pricingPackages } from "@/constants/portfolio";

interface PricingFormData {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  pagesNeeded: string;
  needsBooking: boolean;
  addOns: {
    logoDesign: boolean;
    customEmail: boolean;
    advancedSeo: boolean;
  };
  notes: string;
}

export default function PricingScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation();

  const [formData, setFormData] = useState<PricingFormData>({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    pagesNeeded: "3-5",
    needsBooking: false,
    addOns: {
      logoDesign: false,
      customEmail: false,
      advancedSeo: false,
    },
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<{ name: string; email: string }>>({});

  const calculateEstimate = () => {
    let base = formData.needsBooking ? 2400 : 1200;
    
    const pageOption = pageOptions.find((p) => p.value === formData.pagesNeeded);
    const pageCount = pageOption?.count || 5;
    if (pageCount > 5) {
      base += (pageCount - 5) * 150;
    }

    if (formData.addOns.logoDesign) base += 300;
    if (formData.addOns.customEmail) base += 15;
    if (formData.addOns.advancedSeo) base += 400;

    return {
      min: base,
      max: Math.round(base * 1.2),
    };
  };

  const estimate = calculateEstimate();

  const mutation = useMutation({
    mutationFn: async (data: PricingFormData & { estimateMin: number; estimateMax: number }) => {
      const response = await apiRequest("POST", "/api/pricing-inquiries", data);
      return response.json();
    },
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        "Estimate Sent!",
        "We'll be in touch within 24 hours with a detailed quote.",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    },
    onError: (error: Error) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Error", error.message || "Failed to send request. Please try again.");
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<{ name: string; email: string }> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      mutation.mutate({
        ...formData,
        estimateMin: estimate.min,
        estimateMax: estimate.max,
      });
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  const isFormValid = formData.name.trim() && formData.email.trim();

  return (
    <ThemedView style={styles.container}>
      <KeyboardAwareScrollViewCompat
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <ThemedText type="h2" style={styles.title}>
            Get Your Estimate
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.subtitle, { color: theme.textSecondary }]}
          >
            Transparent pricing with no hidden fees
          </ThemedText>
        </View>

        <View
          style={[
            styles.estimateCard,
            {
              backgroundColor: isDark ? BrandColors.graphite : theme.backgroundDefault,
              borderColor: BrandColors.purple,
            },
          ]}
        >
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Your Estimate
          </ThemedText>
          <View style={styles.estimateRow}>
            <ThemedText type="h2" style={{ color: BrandColors.purple }}>
              €{estimate.min.toLocaleString()}
            </ThemedText>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              {" "}- €{estimate.max.toLocaleString()}
            </ThemedText>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            Contact Info
          </ThemedText>
          <TextInput
            label="Your Name *"
            placeholder="John Smith"
            value={formData.name}
            onChangeText={(value) => setFormData((p) => ({ ...p, name: value }))}
            error={errors.name}
            autoCapitalize="words"
          />
          <TextInput
            label="Email *"
            placeholder="john@example.com"
            value={formData.email}
            onChangeText={(value) => setFormData((p) => ({ ...p, email: value }))}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            label="Phone (Optional)"
            placeholder="+353 877403090"
            value={formData.phone}
            onChangeText={(value) => setFormData((p) => ({ ...p, phone: value }))}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.section}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            Business Details
          </ThemedText>

          <ThemedText type="small" style={styles.label}>
            Business Type
          </ThemedText>
          <View style={styles.optionsGrid}>
            {businessTypes.map((type) => (
              <Pressable
                key={type}
                onPress={() => {
                  Haptics.selectionAsync();
                  setFormData((p) => ({ ...p, businessType: type }));
                }}
                style={[
                  styles.optionChip,
                  {
                    backgroundColor:
                      formData.businessType === type
                        ? BrandColors.purple
                        : theme.backgroundDefault,
                    borderColor:
                      formData.businessType === type
                        ? BrandColors.purple
                        : theme.border,
                  },
                ]}
              >
                <ThemedText
                  type="small"
                  style={{
                    color: formData.businessType === type ? "#FFFFFF" : theme.text,
                  }}
                >
                  {type}
                </ThemedText>
              </Pressable>
            ))}
          </View>

          <ThemedText type="small" style={styles.label}>
            Pages Needed
          </ThemedText>
          <View style={styles.optionsRow}>
            {pageOptions.map((option) => (
              <Pressable
                key={option.value}
                onPress={() => {
                  Haptics.selectionAsync();
                  setFormData((p) => ({ ...p, pagesNeeded: option.value }));
                }}
                style={[
                  styles.pageChip,
                  {
                    backgroundColor:
                      formData.pagesNeeded === option.value
                        ? BrandColors.purple
                        : theme.backgroundDefault,
                    borderColor:
                      formData.pagesNeeded === option.value
                        ? BrandColors.purple
                        : theme.border,
                  },
                ]}
              >
                <ThemedText
                  type="small"
                  style={{
                    color: formData.pagesNeeded === option.value ? "#FFFFFF" : theme.text,
                  }}
                >
                  {option.label}
                </ThemedText>
              </Pressable>
            ))}
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchText}>
              <ThemedText type="body">Need Booking System?</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                +€1,200 for real-time bookings & payments
              </ThemedText>
            </View>
            <Switch
              value={formData.needsBooking}
              onValueChange={(value) => {
                Haptics.selectionAsync();
                setFormData((p) => ({ ...p, needsBooking: value }));
              }}
              trackColor={{ false: theme.border, true: BrandColors.purple }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            Add-ons
          </ThemedText>

          {[
            { key: "logoDesign", label: "Logo Design", price: "€300" },
            { key: "customEmail", label: "Custom Email Inbox", price: "€15/mo" },
            { key: "advancedSeo", label: "Advanced SEO", price: "€400" },
          ].map((addon) => (
            <Pressable
              key={addon.key}
              onPress={() => {
                Haptics.selectionAsync();
                setFormData((p) => ({
                  ...p,
                  addOns: {
                    ...p.addOns,
                    [addon.key]: !p.addOns[addon.key as keyof typeof p.addOns],
                  },
                }));
              }}
              style={[
                styles.addonRow,
                {
                  backgroundColor: theme.backgroundDefault,
                  borderColor: formData.addOns[addon.key as keyof typeof formData.addOns]
                    ? BrandColors.purple
                    : theme.border,
                },
              ]}
            >
              <View style={styles.addonCheck}>
                {formData.addOns[addon.key as keyof typeof formData.addOns] ? (
                  <Feather name="check-square" size={20} color={BrandColors.purple} />
                ) : (
                  <Feather name="square" size={20} color={theme.textSecondary} />
                )}
              </View>
              <ThemedText type="body" style={styles.addonLabel}>
                {addon.label}
              </ThemedText>
              <ThemedText type="small" style={{ color: BrandColors.purple }}>
                {addon.price}
              </ThemedText>
            </Pressable>
          ))}
        </View>

        <TextInput
          label="Additional Notes"
          placeholder="Any specific requirements..."
          value={formData.notes}
          onChangeText={(value) => setFormData((p) => ({ ...p, notes: value }))}
          multiline
        />

        <Button
          onPress={handleSubmit}
          disabled={!isFormValid || mutation.isPending}
          style={styles.submitButton}
        >
          {mutation.isPending ? "Sending..." : "Get My Quote"}
        </Button>
      </KeyboardAwareScrollViewCompat>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  subtitle: {},
  estimateCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 2,
    marginBottom: Spacing["2xl"],
    alignItems: "center",
  },
  estimateRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginTop: Spacing.xs,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  label: {
    marginBottom: Spacing.sm,
    fontWeight: "500",
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  optionChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  optionsRow: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  pageChip: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: "center",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
  },
  switchText: {
    flex: 1,
    marginRight: Spacing.md,
  },
  addonRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  addonCheck: {
    marginRight: Spacing.md,
  },
  addonLabel: {
    flex: 1,
  },
  submitButton: {
    marginTop: Spacing.lg,
  },
});
