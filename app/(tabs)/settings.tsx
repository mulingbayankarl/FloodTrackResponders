import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useResponderTheme } from "@/constants/responder-theme";

const sections = [
  {
    title: "Account",
    icon: "person-outline",
    items: [
      { label: "Profile Information", type: "link" },
      { label: "Change Password", type: "link" },
      { label: "Unit Assignment", type: "link" },
    ],
  },
  {
    title: "Notifications",
    icon: "notifications-outline",
    items: [
      { label: "Push Notifications", type: "switch", stateKey: "push" },
      { label: "Sound Alerts", type: "switch", stateKey: "sound" },
      { label: "Notification Preferences", type: "link" },
    ],
  },
  {
    title: "Response Settings",
    icon: "shield-outline",
    items: [
      { label: "Auto-Dispatch Mode", type: "switch", stateKey: "dispatch" },
      { label: "Response Radius", type: "link" },
      { label: "Priority Levels", type: "link" },
    ],
  },
  {
    title: "Map Settings",
    icon: "map-outline",
    items: [
      { label: "Default Map View", type: "link" },
      { label: "Heatmap Intensity", type: "link" },
      { label: "Location Services", type: "link" },
    ],
  },
  {
    title: "Appearance",
    icon: "moon-outline",
    items: [
      { label: "Dark Mode", type: "switch", stateKey: "darkMode" },
      { label: "Language", type: "link" },
    ],
  },
  {
    title: "Support",
    icon: "help-circle-outline",
    items: [
      { label: "Help Center", type: "link" },
      { label: "About", type: "link" },
    ],
  },
] as const;

export default function Settings() {
  const navigation = useNavigation();
  const { isDark, setIsDark, colors } = useResponderTheme();
  const [switches, setSwitches] = useState({
    push: true,
    sound: true,
    dispatch: false,
  });

  const toggleSwitch = (key: keyof typeof switches | "darkMode") => {
    if (key === "darkMode") {
      setIsDark(!isDark);
      return;
    }

    setSwitches((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  const textColor = colors.text;
  const mutedTextColor = colors.muted;
  const dividerColor = colors.divider;

  return (
    <SafeAreaView
      style={[styles.safeArea, isDark && styles.safeAreaDark]}
      edges={["top"]}
    >
      <View style={[styles.header, isDark && styles.headerDark]}>
        <TouchableOpacity
          style={[styles.menuButton, isDark && styles.roundButtonDark]}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Ionicons
            name="menu-outline"
            size={24}
            color={isDark ? "#F7F2EA" : "#8B7A72"}
          />
        </TouchableOpacity>

        <View style={[styles.brandIcon, isDark && styles.roundButtonDark]}>
          <Ionicons name="medical" size={13} color="#D94B2B" />
        </View>

        <View style={styles.headerText}>
          <Text style={styles.appName}>FloodTrack PH</Text>
          <Text style={styles.portalText}>Responder Portal</Text>
        </View>

        <TouchableOpacity
          style={[styles.notificationButton, isDark && styles.roundButtonDark]}
          onPress={() => router.push("/(tabs)/notifications")}
        >
          <Ionicons
            name="notifications-outline"
            size={20}
            color={isDark ? "#F7F2EA" : "#8B7A72"}
          />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>5</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={[styles.subHeader, isDark && styles.headerDark]}>
        <View style={styles.titleBlock}>
          <Text style={styles.screenTitle}>Settings</Text>
          <Text style={styles.subtitle}>Manage your preferences</Text>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <Ionicons
                name={section.icon}
                size={15}
                color={isDark ? "#AA9E96" : "#B3AAA6"}
              />
              <Text style={[styles.sectionTitle, { color: mutedTextColor }]}>
                {section.title}
              </Text>
            </View>

            <View style={[styles.card, isDark && styles.cardDark]}>
              {section.items.map((item, index) => {
                const isLast = index === section.items.length - 1;

                return (
                  <TouchableOpacity
                    key={item.label}
                    style={[
                      styles.row,
                      { borderBottomColor: dividerColor },
                      isLast && styles.lastRow,
                    ]}
                    activeOpacity={item.type === "link" ? 0.7 : 1}
                  >
                    <Text style={[styles.rowLabel, { color: textColor }]}>
                      {item.label}
                    </Text>

                    {item.type === "switch" ? (
                      <Switch
                        value={
                          item.stateKey === "darkMode"
                            ? isDark
                            : switches[item.stateKey]
                        }
                        onValueChange={() => toggleSwitch(item.stateKey)}
                        trackColor={{ false: "#D5C5AE", true: "#6F8F6A" }}
                        thumbColor="#FFFFFF"
                        ios_backgroundColor="#D5C5AE"
                      />
                    ) : (
                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={mutedTextColor}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}

        <Text style={[styles.versionText, { color: mutedTextColor }]}>
          FloodTrack PH Responder v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E6D2B2",
  },

  safeAreaDark: {
    backgroundColor: "#1F1A18",
  },

  header: {
    height: 58,
    backgroundColor: "#B9ADAD",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  headerDark: {
    backgroundColor: "#332B28",
  },

  menuButton: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: "#D8C8AD",
    alignItems: "center",
    justifyContent: "center",
  },

  roundButtonDark: {
    backgroundColor: "#4A403B",
  },

  brandIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#D8C8AD",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },

  headerText: {
    flex: 1,
    marginLeft: 8,
  },

  appName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  portalText: {
    color: "#F4EEEE",
    fontSize: 11,
    marginTop: 2,
  },

  notificationButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#D8C8AD",
    alignItems: "center",
    justifyContent: "center",
  },

  badge: {
    position: "absolute",
    right: -4,
    top: -5,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#D91B4C",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  subHeader: {
    height: 54,
    backgroundColor: "#B9ADAD",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(74, 61, 58, 0.12)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },

  titleBlock: {
    flex: 1,
  },

  screenTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  subtitle: {
    color: "#EFE8E8",
    fontSize: 11,
    marginTop: 2,
  },

  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 34,
  },

  section: {
    marginBottom: 15,
  },

  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 9,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6F6661",
    marginLeft: 8,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    overflow: "hidden",
  },

  cardDark: {
    backgroundColor: "#2A2421",
  },

  row: {
    minHeight: 69,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E3DBD7",
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  rowLabel: {
    flex: 1,
    fontSize: 14,
    color: "#2F2927",
    paddingRight: 12,
  },

  versionText: {
    color: "#7A6F6A",
    fontSize: 11,
    textAlign: "center",
    marginTop: 2,
  },
});
