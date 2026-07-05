import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useResponderTheme } from "@/constants/responder-theme";

const notifications = [
  {
    title: "New Critical Incident",
    message: "Flash flood reported in Barangay Looc",
    time: "5 mins ago",
    icon: "warning-outline",
    iconColor: "#D91B4C",
    iconBg: "#FFE8EF",
    unread: true,
  },
  {
    title: "Incident Resolved",
    message: "Debris on Road - Mountain Pass has been cleared",
    time: "15 mins ago",
    icon: "checkmark-circle-outline",
    iconColor: "#10A851",
    iconBg: "#E8F8EF",
    unread: true,
  },
  {
    title: "Unit Dispatched",
    message: "Unit R-502 has been dispatched to Barangay Mataas na Kahoy",
    time: "32 mins ago",
    icon: "information-circle-outline",
    iconColor: "#AFA6A6",
    iconBg: "#F7F5F4",
    unread: true,
  },
  {
    title: "Area Update",
    message: "Water levels rising in coastal areas",
    time: "45 mins ago",
    icon: "location-outline",
    iconColor: "#FF4D16",
    iconBg: "#FFF3E9",
    unread: true,
  },
  {
    title: "Shift Reminder",
    message: "Your shift ends in 2 hours",
    time: "1 hour ago",
    icon: "time-outline",
    iconColor: "#B8AFAF",
    iconBg: "#F7F5F4",
    unread: false,
  },
] as const;

export default function Notifications() {
  const navigation = useNavigation();
  const { colors } = useResponderTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={["top"]}>
      <View style={[styles.header, { backgroundColor: colors.header }]}>
        <TouchableOpacity
          style={[styles.menuButton, { backgroundColor: colors.roundButton }]}
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Ionicons name="menu-outline" size={24} color={colors.icon} />
        </TouchableOpacity>

        <View style={[styles.brandIcon, { backgroundColor: colors.roundButton }]}>
          <Ionicons name="medical" size={13} color="#D94B2B" />
        </View>

        <View style={styles.headerText}>
          <Text style={styles.appName}>FloodTrack PH</Text>
          <Text style={styles.portalText}>Responder Portal</Text>
        </View>

        <TouchableOpacity
          style={[styles.notificationButton, { backgroundColor: colors.roundButton }]}
          onPress={() => router.push("/(tabs)/notifications")}
        >
          <Ionicons name="notifications-outline" size={20} color={colors.icon} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>5</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={[styles.subHeader, { backgroundColor: colors.subHeader }]}>
        <View style={styles.titleBlock}>
          <Text style={styles.screenTitle}>Notifications</Text>
          <Text style={styles.unreadText}>5 unread</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.markReadText}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {notifications.map((item) => (
          <TouchableOpacity key={item.title} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.divider }]} activeOpacity={0.8}>
            <View style={[styles.iconBox, { backgroundColor: item.iconBg }]}>
              <Ionicons name={item.icon} size={21} color={item.iconColor} />
            </View>

            <View style={styles.cardBody}>
              <Text style={[styles.notificationTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.messageText, { color: colors.muted }]}>{item.message}</Text>

              <View style={styles.timeRow}>
                <Ionicons name="time-outline" size={13} color={colors.muted} />
                <Text style={[styles.timeText, { color: colors.muted }]}>{item.time}</Text>
              </View>
            </View>

            {item.unread && <View style={styles.unreadDot} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#E6D2B2",
  },

  header: {
    height: 58,
    backgroundColor: "#B9ADAD",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  menuButton: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: "#D8C8AD",
    alignItems: "center",
    justifyContent: "center",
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

  unreadText: {
    color: "#EFE8E8",
    fontSize: 11,
    marginTop: 2,
  },

  markReadText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },

  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 28,
  },

  card: {
    minHeight: 92,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D9D0CC",
    flexDirection: "row",
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  cardBody: {
    flex: 1,
    paddingRight: 12,
  },

  notificationTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2F2927",
    marginBottom: 6,
  },

  messageText: {
    fontSize: 13,
    lineHeight: 19,
    color: "#6B605C",
  },

  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  timeText: {
    fontSize: 11,
    color: "#6F6661",
    marginLeft: 5,
  },

  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#B7AFAF",
    marginTop: 4,
  },
});
