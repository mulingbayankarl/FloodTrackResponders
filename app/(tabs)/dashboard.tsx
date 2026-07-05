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

const stats = [
  {
    label: "Active Alerts",
    value: "12",
    icon: "warning-outline",
    color: "#D91B4C",
    route: "/(tabs)/insidente",
  },
  {
    label: "Responding",
    value: "5",
    icon: "navigate-outline",
    color: "#AAA0A0",
    route: "/(tabs)/unit",
  },
  {
    label: "Resolved Today",
    value: "23",
    icon: "trending-up-outline",
    color: "#D6C6B3",
    route: "/(tabs)/insidente",
  },
  {
    label: "Avg Response",
    value: "8m",
    icon: "time-outline",
    color: "#C9B7A7",
    route: "/(tabs)/unit",
  },
] as const;

const incidents = [
  {
    title: "Flash Flood - Nasugbu",
    location: "Barangay Looc, Nasugbu, Batangas",
    time: "5 mins ago",
    priority: "critical",
    status: "pending",
    priorityColor: "#D91B4C",
  },
  {
    title: "Road Hazard - Coastal Area",
    location: "Barangay Mataas na Kahoy, Nasugbu, Batangas",
    time: "12 mins ago",
    priority: "high",
    status: "responding",
    priorityColor: "#FF6B00",
  },
  {
    title: "Standing Water - Town Center",
    location: "Barangay Poblacion, Nasugbu, Batangas",
    time: "18 mins ago",
    priority: "medium",
    status: "pending",
    priorityColor: "#F4B400",
  },
];

export default function Dashboard() {
  const navigation = useNavigation();
  const { colors } = useResponderTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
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

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.welcomeCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.welcomeTitle, { color: colors.text }]}>Welcome, Responder</Text>
          <Text style={[styles.dateText, { color: colors.muted }]}>Saturday, March 28, 2026</Text>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.statCard, { backgroundColor: colors.card }]}
              activeOpacity={0.8}
              onPress={() => router.push(item.route)}
            >
              <View style={[styles.statIcon, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={22} color="#FFFFFF" />
              </View>

              <Text style={[styles.statValue, { color: colors.text }]}>{item.value}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Priority Incidents</Text>
          <TouchableOpacity onPress={() => router.push("/(tabs)/insidente")}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {incidents.map((incident) => (
          <TouchableOpacity
            key={incident.title}
            style={[styles.incidentCard, { backgroundColor: colors.card }]}
            activeOpacity={0.8}
            onPress={() => router.push("/(tabs)/insidente")}
          >
            <View style={styles.incidentTop}>
              <Text style={[styles.incidentTitle, { color: colors.text }]} numberOfLines={1}>
                {incident.title}
              </Text>

              <View
                style={[
                  styles.priorityPill,
                  { backgroundColor: incident.priorityColor },
                ]}
              >
                <Text style={styles.priorityText}>{incident.priority}</Text>
              </View>
            </View>

            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={13} color={colors.muted} />
              <Text style={[styles.locationText, { color: colors.muted }]} numberOfLines={1}>
                {incident.location}
              </Text>
            </View>

            <View style={styles.incidentFooter}>
              <View style={styles.timeRow}>
                <Ionicons name="time-outline" size={13} color={colors.muted} />
                <Text style={[styles.timeText, { color: colors.muted }]}>{incident.time}</Text>
              </View>

              <View style={styles.statusPill}>
                <Text style={styles.statusText}>{incident.status}</Text>
              </View>
            </View>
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
    paddingHorizontal: 16,
  },

  menuButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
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

  container: {
    flex: 1,
  },

  content: {
    padding: 16,
    paddingBottom: 30,
  },

  welcomeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 16,
    minHeight: 78,
    justifyContent: "center",
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  welcomeTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: "#342D2B",
    marginBottom: 8,
  },

  dateText: {
    fontSize: 13,
    color: "#756A65",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },

  statCard: {
    width: "48%",
    height: 98,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  statValue: {
    position: "absolute",
    top: 26,
    right: 18,
    fontSize: 22,
    color: "#342D2B",
  },

  statLabel: {
    fontSize: 11,
    color: "#6F6661",
    marginTop: 2,
  },

  sectionHeader: {
    marginTop: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#342D2B",
  },

  viewAll: {
    fontSize: 13,
    color: "#B7AAA6",
  },

  incidentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 16,
    minHeight: 122,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  incidentTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  incidentTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: "#342D2B",
    marginRight: 8,
  },

  priorityPill: {
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },

  priorityText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  locationText: {
    flex: 1,
    fontSize: 11,
    color: "#6F6661",
    marginLeft: 3,
  },

  incidentFooter: {
    marginTop: 34,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  timeRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  timeText: {
    fontSize: 11,
    color: "#6F6661",
    marginLeft: 4,
  },

  statusPill: {
    borderWidth: 1,
    borderColor: "#B8AFAF",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },

  statusText: {
    fontSize: 11,
    color: "#7A7070",
  },
});
