import React, { useState } from "react";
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

const filters = ["All", "Pending", "Active", "Resolved"];

const incidents = [
  {
    title: "Flash Flood - Nasugbu",
    location: "Barangay Looc, Nasugbu, Batangas",
    reporter: "Maria Santos",
    time: "5 mins ago",
    priority: "critical",
    status: "pending",
    priorityColor: "#D91B4C",
  },
  {
    title: "Road Hazard - Coastal Area",
    location: "Barangay Mataas na Kahoy, Nasugbu, Batangas",
    reporter: "Juan Dela Cruz",
    time: "12 mins ago",
    priority: "high",
    status: "responding",
    priorityColor: "#FF6B00",
  },
  {
    title: "Standing Water - Town Center",
    location: "Barangay Poblacion, Nasugbu, Batangas",
    reporter: "Ana Reyes",
    time: "25 mins ago",
    priority: "medium",
    status: "pending",
    priorityColor: "#F4B400",
  },
  {
    title: "Flooded Road - Highway",
    location: "Barangay Kayrilaw, Nasugbu, Batangas",
    reporter: "Carlos Mendoza",
    time: "32 mins ago",
    priority: "high",
    status: "responding",
    priorityColor: "#FF6B00",
  },
];

export default function Insidente() {
  const [activeFilter, setActiveFilter] = useState("All");
  const navigation = useNavigation();
  const { colors } = useResponderTheme();

  const filteredIncidents = incidents.filter((incident) => {
    const normalizedStatus = incident.status.toLowerCase();

    switch (activeFilter.toLowerCase()) {
      case "pending":
        return normalizedStatus === "pending";
      case "active":
        return normalizedStatus === "active" || normalizedStatus === "responding";
      case "resolved":
        return normalizedStatus === "resolved";
      default:
        return true;
    }
  });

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
        <View style={styles.titleRow}>
          <Text style={[styles.screenTitle, { color: colors.text }]}>All Incidents</Text>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="filter-outline" size={22} color="#B3AAA6" />
          </TouchableOpacity>
        </View>

        <View style={[styles.segmentedControl, { backgroundColor: colors.cardAlt }]}>
          {filters.map((filter) => {
            const isActive = filter === activeFilter;

            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.segmentButton,
                  isActive && styles.segmentButtonActive,
                ]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  style={[
                    styles.segmentText,
                    { color: colors.text },
                    isActive && styles.segmentTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {filteredIncidents.map((incident) => (
          <View key={incident.title} style={[styles.incidentCard, { backgroundColor: colors.card }]}>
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

            <Text style={[styles.reporterText, { color: colors.muted }]}>
              Reported by: {incident.reporter}
            </Text>

            <View style={styles.incidentFooter}>
              <View style={styles.timeRow}>
                <Ionicons name="time-outline" size={13} color={colors.muted} />
                <Text style={[styles.timeText, { color: colors.muted }]}>{incident.time}</Text>
              </View>

              <View style={styles.statusPill}>
                <Text style={styles.statusText}>
                  {incident.status === "responding" ? "active" : incident.status}
                </Text>
              </View>
            </View>
          </View>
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

  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 30,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  screenTitle: {
    fontSize: 20,
    fontWeight: "500",
    color: "#2F2927",
  },

  filterButton: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
  },

  segmentedControl: {
    height: 34,
    borderRadius: 17,
    backgroundColor: "#EADCC8",
    flexDirection: "row",
    padding: 2,
    marginBottom: 22,
  },

  segmentButton: {
    flex: 1,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  segmentButtonActive: {
    backgroundColor: "#B5AAAA",
  },

  segmentText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2F2927",
  },

  segmentTextActive: {
    color: "#FFFFFF",
  },

  incidentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    minHeight: 138,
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
    fontSize: 14,
    fontWeight: "600",
    color: "#2F2927",
    marginRight: 5,
  },

  priorityPill: {
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },

  priorityText: {
    color: "#FFFFFF",
    fontSize: 11,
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

  reporterText: {
    fontSize: 11,
    color: "#6F6661",
    marginTop: 8,
  },

  incidentFooter: {
    marginTop: 30,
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
