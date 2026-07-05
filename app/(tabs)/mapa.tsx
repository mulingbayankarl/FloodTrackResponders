import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { useResponderTheme } from "@/constants/responder-theme";
import MapView, {
  Circle,
  Marker,
  PROVIDER_GOOGLE,
  type MapType,
} from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

const NASUGBU_REGION = {
  latitude: 14.0669,
  longitude: 120.6318,
  latitudeDelta: 0.085,
  longitudeDelta: 0.055,
};

const severityLevels = [
  { label: "Critical", color: "#D91B4C" },
  { label: "High", color: "#FF6B00" },
  { label: "Medium", color: "#F4B400" },
  { label: "Low", color: "#3B82F6" },
];

const floodZones = [
  {
    id: "critical-zone",
    latitude: 14.0745,
    longitude: 120.6328,
    radius: 1400,
    color: "rgba(217, 27, 76, 0.26)",
  },
  {
    id: "high-zone",
    latitude: 14.0528,
    longitude: 120.6267,
    radius: 1100,
    color: "rgba(255, 107, 0, 0.24)",
  },
  {
    id: "medium-zone",
    latitude: 14.089,
    longitude: 120.621,
    radius: 900,
    color: "rgba(244, 180, 0, 0.2)",
  },
];

const mapTypes: { label: string; value: MapType }[] = [
  { label: "Standard", value: "standard" },
  { label: "Satellite", value: "satellite" },
  { label: "Hybrid", value: "hybrid" },
  { label: "Terrain", value: "terrain" },
];

export default function Mapa() {
  const [mapType, setMapType] = useState<MapType>("standard");
  const [heatmapVisible, setHeatmapVisible] = useState(true);
  const [selectorVisible, setSelectorVisible] = useState(false);
  const navigation = useNavigation();
  const { colors, isDark } = useResponderTheme();
  const mapRef = useRef<MapView>(null);
  const params = useLocalSearchParams<{
    latitude?: string;
    longitude?: string;
    unitName?: string;
    unitId?: string;
    location?: string;
  }>();

  const trackedUnit = useMemo(() => {
    const latitude = Number(params.latitude);
    const longitude = Number(params.longitude);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return null;
    }

    return {
      latitude,
      longitude,
      unitName: params.unitName ?? "Tracked Unit",
      unitId: params.unitId ?? "",
      location: params.location ?? "Nasugbu, Batangas",
    };
  }, [params.latitude, params.longitude, params.unitName, params.unitId, params.location]);

  const activeMapLabel = useMemo(
    () => mapTypes.find((item) => item.value === mapType)?.label ?? "Standard",
    [mapType],
  );

  useEffect(() => {
    if (!trackedUnit) {
      return;
    }

    mapRef.current?.animateToRegion(
      {
        latitude: trackedUnit.latitude,
        longitude: trackedUnit.longitude,
        latitudeDelta: 0.025,
        longitudeDelta: 0.018,
      },
      700,
    );
  }, [trackedUnit]);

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

      <View style={[styles.mapWrap, { backgroundColor: colors.background }]}>
        <MapView
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={StyleSheet.absoluteFill}
          initialRegion={
            trackedUnit
              ? {
                  latitude: trackedUnit.latitude,
                  longitude: trackedUnit.longitude,
                  latitudeDelta: 0.025,
                  longitudeDelta: 0.018,
                }
              : NASUGBU_REGION
          }
          mapType={mapType}
          userInterfaceStyle={isDark ? "dark" : "light"}
          showsCompass={false}
          showsMyLocationButton={false}
          toolbarEnabled={false}
        >
          {heatmapVisible &&
            floodZones.map((zone) => (
              <Circle
                key={zone.id}
                center={{
                  latitude: zone.latitude,
                  longitude: zone.longitude,
                }}
                radius={zone.radius}
                fillColor={zone.color}
                strokeColor="transparent"
              />
            ))}

          <Marker
            coordinate={{
              latitude: trackedUnit?.latitude ?? 14.0669,
              longitude: trackedUnit?.longitude ?? 120.6318,
            }}
            anchor={{ x: 0.5, y: 0.5 }}
            title={trackedUnit?.unitName}
            description={trackedUnit?.location}
          >
            <View style={styles.centerMarker} />
          </Marker>
        </MapView>

        <View style={[styles.legendCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.legendTitle, { color: colors.text }]}>Severity Levels</Text>
          {severityLevels.map((level) => (
            <View key={level.label} style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: level.color }]} />
              <Text style={[styles.legendLabel, { color: colors.text }]}>{level.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.topControls}>
          <TouchableOpacity
            style={[
              styles.heatmapButton,
              { backgroundColor: colors.card },
              heatmapVisible && styles.heatmapButtonActive,
            ]}
            onPress={() => setHeatmapVisible((value) => !value)}
          >
            <Ionicons name="layers-outline" size={17} color={colors.icon} />
            <Text style={[styles.heatmapText, { color: colors.text }]}>Heatmap</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.mapTypeButton, { backgroundColor: colors.card }]}
            onPress={() => setSelectorVisible(true)}
          >
            <Ionicons name="map-outline" size={17} color={colors.icon} />
            <Text style={[styles.mapTypeText, { color: colors.text }]}>{activeMapLabel}</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
          <View style={[styles.warningIcon, { backgroundColor: colors.cardAlt }]}>
            <Ionicons name="warning-outline" size={22} color="#B7AAAA" />
          </View>

          <View style={styles.summaryText}>
            <Text style={[styles.summaryTitle, { color: colors.text }]}>
              {trackedUnit ? trackedUnit.unitName : "Nasugbu, Batangas Area"}
            </Text>
            <Text style={[styles.summarySubtitle, { color: colors.muted }]}>
              {trackedUnit
                ? `${trackedUnit.unitId} - ${trackedUnit.location}`
                : "Showing 5 active incidents"}
            </Text>

            <View style={styles.countRow}>
              <View style={[styles.countPill, styles.criticalPill]}>
                <Text style={styles.countText}>2 Critical</Text>
              </View>
              <View style={[styles.countPill, styles.highPill]}>
                <Text style={styles.countText}>2 High</Text>
              </View>
              <View style={[styles.countPill, styles.mediumPill]}>
                <Text style={styles.countText}>1 Medium</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      <Modal
        transparent
        animationType="fade"
        visible={selectorVisible}
        onRequestClose={() => setSelectorVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setSelectorVisible(false)}
        >
          <View style={[styles.selectorCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.selectorTitle, { color: colors.text }]}>Map Type</Text>
            {mapTypes.map((item) => {
              const isActive = item.value === mapType;

              return (
                <TouchableOpacity
                  key={item.value}
                  style={styles.selectorRow}
                  onPress={() => {
                    setMapType(item.value);
                    setSelectorVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.selectorText,
                      { color: colors.muted },
                      isActive && styles.selectorTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {isActive && (
                    <Ionicons name="checkmark" size={18} color="#8B6F5A" />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </Pressable>
      </Modal>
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

  mapWrap: {
    flex: 1,
    backgroundColor: "#EADCC8",
  },

  legendCard: {
    position: "absolute",
    top: 14,
    left: 16,
    width: 126,
    minHeight: 210,
    backgroundColor: "#FFFFFF",
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 13,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  legendTitle: {
    fontSize: 11,
    color: "#2F2927",
    marginBottom: 24,
  },

  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 27,
  },

  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },

  legendLabel: {
    fontSize: 11,
    color: "#2F2927",
  },

  topControls: {
    position: "absolute",
    top: 14,
    right: 16,
    alignItems: "flex-end",
    gap: 10,
  },

  heatmapButton: {
    height: 44,
    minWidth: 104,
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  heatmapButtonActive: {
    borderWidth: 1,
    borderColor: "#EEE6DC",
  },

  heatmapText: {
    fontSize: 12,
    color: "#2F2927",
    marginLeft: 8,
  },

  mapTypeButton: {
    height: 38,
    minWidth: 104,
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  mapTypeText: {
    fontSize: 11,
    color: "#2F2927",
    marginLeft: 7,
  },

  centerMarker: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#9EA7AF",
  },

  summaryCard: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 14,
    minHeight: 94,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    padding: 16,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 4 },
  },

  warningIcon: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: "#F7F5F3",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  summaryText: {
    flex: 1,
  },

  summaryTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2F2927",
    marginBottom: 5,
  },

  summarySubtitle: {
    fontSize: 11,
    color: "#6F6661",
    marginBottom: 10,
  },

  countRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },

  countPill: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  criticalPill: {
    backgroundColor: "#D91B4C",
  },

  highPill: {
    backgroundColor: "#FF6B00",
  },

  mediumPill: {
    backgroundColor: "#F4B400",
  },

  countText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.24)",
    alignItems: "flex-end",
    paddingTop: 98,
    paddingRight: 16,
  },

  selectorCard: {
    width: 176,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    elevation: 7,
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  selectorTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2F2927",
    paddingHorizontal: 14,
    paddingBottom: 7,
  },

  selectorRow: {
    height: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },

  selectorText: {
    fontSize: 13,
    color: "#5E5550",
  },

  selectorTextActive: {
    color: "#2F2927",
    fontWeight: "700",
  },
});
