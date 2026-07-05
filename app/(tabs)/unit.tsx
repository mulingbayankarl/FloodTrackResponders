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
  { label: "On Scene", value: "2" },
  { label: "Available", value: "2" },
  { label: "Offline", value: "1" },
];

const units = [
  {
    name: "Rescue Team Alpha",
    id: "R-501",
    status: "On Scene",
    statusColor: "#00B84A",
    responders: "5 responders",
    location: "Barangay Looc, Nasugbu",
    incident: "Flash Flood - Nasugbu",
    eta: "ETA: 5 mins",
    latitude: 14.0811,
    longitude: 120.6283,
  },
  {
    name: "Medical Response Unit",
    id: "R-502",
    status: "On Scene",
    statusColor: "#00B84A",
    responders: "3 responders",
    location: "Barangay Mataas na Kahoy",
    incident: "Road Hazard - Coastal Area",
    eta: "ETA: 8 mins",
    latitude: 14.0542,
    longitude: 120.6428,
  },
  {
    name: "Emergency Support Team",
    id: "R-503",
    status: "Available",
    statusColor: "#3B82F6",
    responders: "4 responders",
    location: "Nasugbu Municipal Hall",
    incident: "Ready for dispatch",
    eta: "Standby",
    latitude: 14.0669,
    longitude: 120.6318,
  },
];

export default function Unit() {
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
          <Text style={styles.screenTitle}>Active Units</Text>
          <Text style={styles.subtitle}>5 total units</Text>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsRow}>
          {stats.map((item) => (
            <View key={item.label} style={[styles.statCard, { backgroundColor: colors.card }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>{item.value}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>{item.label}</Text>
            </View>
          ))}
        </View>

        {units.map((unit) => (
          <View key={unit.id} style={[styles.unitCard, { backgroundColor: colors.card }]}>
            <View style={styles.unitTop}>
              <View style={[styles.unitIconBox, { backgroundColor: colors.cardAlt }]}>
                <Ionicons name="navigate-outline" size={23} color="#B7AFAF" />
              </View>

              <View style={styles.unitTitleBlock}>
                <View style={styles.nameRow}>
                  <Text style={[styles.unitName, { color: colors.text }]} numberOfLines={1}>
                    {unit.name}
                  </Text>
                  <View
                    style={[
                      styles.statusPill,
                      { backgroundColor: unit.statusColor },
                    ]}
                  >
                    <Text style={styles.statusText}>{unit.status}</Text>
                  </View>
                </View>
                <Text style={[styles.unitId, { color: colors.muted }]}>Unit ID: {unit.id}</Text>
              </View>
            </View>

            <View style={styles.details}>
              <View style={styles.detailRow}>
                <Ionicons name="person-outline" size={14} color={colors.muted} />
                <Text style={[styles.detailText, { color: colors.muted }]}>{unit.responders}</Text>
              </View>

              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={14} color={colors.muted} />
                <Text style={[styles.detailText, { color: colors.muted }]}>{unit.location}</Text>
              </View>

              <View style={styles.incidentRow}>
                <View style={styles.incidentDot} />
                <Text style={[styles.incidentText, { color: colors.text }]} numberOfLines={1}>
                  {unit.incident}
                </Text>
                <View style={[styles.etaPill, { borderColor: colors.divider }]}>
                  <Text style={[styles.etaText, { color: colors.text }]}>{unit.eta}</Text>
                </View>
              </View>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="call-outline" size={16} color="#2F2927" />
                <Text style={styles.actionText}>Call</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() =>
                  router.push({
                    pathname: "/(tabs)/mapa",
                    params: {
                      latitude: String(unit.latitude),
                      longitude: String(unit.longitude),
                      unitName: unit.name,
                      unitId: unit.id,
                      location: unit.location,
                    },
                  })
                }
              >
                <Ionicons name="location-outline" size={16} color="#2F2927" />
                <Text style={styles.actionText}>Track</Text>
              </TouchableOpacity>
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
    paddingHorizontal: 13,
    paddingTop: 14,
    paddingBottom: 30,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  statCard: {
    width: "29%",
    height: 88,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  statValue: {
    fontSize: 18,
    color: "#2F2927",
    marginBottom: 26,
  },

  statLabel: {
    position: "absolute",
    bottom: 13,
    fontSize: 11,
    color: "#6F6661",
  },

  unitCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 18,
    marginBottom: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  unitTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  unitIconBox: {
    width: 36,
    height: 36,
    borderRadius: 7,
    backgroundColor: "#F7F5F4",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  unitTitleBlock: {
    flex: 1,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  unitName: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    color: "#2F2927",
    marginRight: 4,
  },

  unitId: {
    fontSize: 11,
    color: "#6F6661",
    marginTop: 5,
  },

  statusPill: {
    borderRadius: 5,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },

  statusText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  details: {
    marginTop: 42,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  detailText: {
    fontSize: 11,
    color: "#6F6661",
    marginLeft: 10,
  },

  incidentRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  incidentDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#D91B4C",
    marginRight: 10,
  },

  incidentText: {
    flex: 1,
    fontSize: 11,
    color: "#2F2927",
    marginRight: 8,
  },

  etaPill: {
    borderWidth: 1,
    borderColor: "#E3DBD7",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  etaText: {
    fontSize: 11,
    color: "#2F2927",
  },

  actionRow: {
    flexDirection: "row",
    gap: 8,
  },

  actionButton: {
    flex: 1,
    height: 29,
    borderRadius: 6,
    backgroundColor: "#DEC6A8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  actionText: {
    fontSize: 14,
    color: "#2F2927",
    marginLeft: 9,
  },
});
