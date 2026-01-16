import React, { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@tanstack/react-query";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { TextInput } from "@/components/TextInput";
import { Button } from "@/components/Button";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BrandColors } from "@/constants/theme";
import { apiRequest } from "@/lib/query-client";

interface DemoFormData {
  businessName: string;
  sector: string;
  businessBio: string;
  website: string;
  contactName: string;
  contactEmail: string;
  phone: string;
}

export default function DemoRequestScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [formData, setFormData] = useState<DemoFormData>({
    businessName: "",
    sector: "",
    businessBio: "",
    website: "",
    contactName: "",
    contactEmail: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Partial<DemoFormData>>({});

  const mutation = useMutation({
    mutationFn: async (data: DemoFormData) => {
      const response = await apiRequest("POST", "/api/demo-requests", data);
      return response.json();
    },
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        "Demo Request Sent!",
        "We'll be in touch within 24 hours to discuss your project.",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    },
    onError: (error: Error) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Error", error.message || "Failed to send request. Please try again.");
    },
  });

  const validateForm = (): boolean => {
    const newErrors: Partial<DemoFormData> = {};

    if (!formData.businessName.trim()) {
      newErrors.businessName = "Business name is required";
    }
    if (!formData.sector.trim()) {
      newErrors.sector = "Sector is required";
    }
    if (!formData.businessBio.trim()) {
      newErrors.businessBio = "Business description is required";
    }
    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      mutation.mutate(formData);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  const updateField = (field: keyof DemoFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const isFormValid =
    formData.businessName.trim() &&
    formData.sector.trim() &&
    formData.businessBio.trim() &&
    formData.contactEmail.trim();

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
            Request a Demo
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.subtitle, { color: theme.textSecondary }]}
          >
            Tell us about your business and we'll create a personalized demo site for you.
          </ThemedText>
        </View>

        <TextInput
          label="Business Name *"
          placeholder="Your business name"
          value={formData.businessName}
          onChangeText={(value) => updateField("businessName", value)}
          error={errors.businessName}
          autoCapitalize="words"
        />

        <TextInput
          label="Sector *"
          placeholder="e.g., CVRT, Dog daycare, Groundworks..."
          value={formData.sector}
          onChangeText={(value) => updateField("sector", value)}
          error={errors.sector}
        />

        <TextInput
          label="Business Description *"
          placeholder="Tell us about what you do..."
          value={formData.businessBio}
          onChangeText={(value) => updateField("businessBio", value)}
          error={errors.businessBio}
          multiline
        />

        <TextInput
          label="Current Website (Optional)"
          placeholder="https://..."
          value={formData.website}
          onChangeText={(value) => updateField("website", value)}
          keyboardType="url"
          autoCapitalize="none"
        />

        <TextInput
          label="Contact Name"
          placeholder="Your name"
          value={formData.contactName}
          onChangeText={(value) => updateField("contactName", value)}
          autoCapitalize="words"
        />

        <TextInput
          label="Email *"
          placeholder="your@email.com"
          value={formData.contactEmail}
          onChangeText={(value) => updateField("contactEmail", value)}
          error={errors.contactEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          label="Phone (Optional)"
          placeholder="+353 877403090"
          value={formData.phone}
          onChangeText={(value) => updateField("phone", value)}
          keyboardType="phone-pad"
        />

        <Button
          onPress={handleSubmit}
          disabled={!isFormValid || mutation.isPending}
          style={styles.submitButton}
        >
          {mutation.isPending ? "Sending..." : "Submit Request"}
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
    marginBottom: Spacing["2xl"],
  },
  title: {
    marginBottom: Spacing.sm,
  },
  subtitle: {
    lineHeight: 22,
  },
  submitButton: {
    marginTop: Spacing.lg,
  },
});
