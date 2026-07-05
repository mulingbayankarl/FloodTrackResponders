import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Drawer } from "expo-router/drawer";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  DrawerContentScrollView,
  DrawerItemList,
  type DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { CommonActions } from "@react-navigation/native";
import { useResponderTheme } from "@/constants/responder-theme";

function ResponderDrawerContent(props: DrawerContentComponentProps) {
  const { colors } = useResponderTheme();
  const [logoutVisible, setLogoutVisible] = useState(false);

  const handleLogout = () => {
    setLogoutVisible(false);

    const parentNavigation = props.navigation.getParent();

    if (parentNavigation) {
      parentNavigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "login" }],
        }),
      );
      return;
    }

    router.replace("/login");
  };

  return (
    <View style={[styles.drawerContainer, { backgroundColor: colors.card }]}>
      <DrawerContentScrollView
        {...props}
        style={styles.drawerScroll}
        contentContainerStyle={styles.drawerScrollContent}
      >
        <View style={[styles.profileHeader, { borderBottomColor: colors.divider }]}>
          <View style={[styles.avatar, { backgroundColor: colors.cardAlt }]}>
            <Ionicons name="person-outline" size={24} color={colors.muted} />
          </View>

          <View style={styles.profileText}>
            <Text style={[styles.profileName, { color: colors.text }]}>
              Responder
            </Text>
            <Text style={[styles.profileUnit, { color: colors.muted }]}>
              Unit ID: R-1024
            </Text>
          </View>

          <TouchableOpacity onPress={() => props.navigation.closeDrawer()}>
            <Ionicons name="close" size={18} color={colors.muted} />
          </TouchableOpacity>
        </View>

        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <TouchableOpacity
        style={[styles.logoutButton, { borderTopColor: colors.divider }]}
        onPress={() => setLogoutVisible(true)}
      >
        <Ionicons name="log-out-outline" size={20} color="#B0002B" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Modal
        transparent
        animationType="fade"
        visible={logoutVisible}
        onRequestClose={() => setLogoutVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setLogoutVisible(false)}
        >
          <Pressable style={[styles.modalCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              Confirm Logout
            </Text>
            <Text style={[styles.modalMessage, { color: colors.muted }]}>
              Are you sure you want to logout? You will need to sign in again to access the responder portal.
            </Text>

            <TouchableOpacity style={styles.confirmButton} onPress={handleLogout}>
              <Text style={styles.confirmText}>Logout</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.cancelButton, { borderColor: colors.divider }]}
              onPress={() => setLogoutVisible(false)}
            >
              <Text style={[styles.cancelText, { color: colors.text }]}>
                Cancel
              </Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

export default function DrawerLayout() {
  const { colors } = useResponderTheme();

  return (
    <Drawer
      drawerContent={(props) => <ResponderDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: colors.text,
        drawerInactiveTintColor: colors.muted,
        drawerActiveBackgroundColor: colors.cardAlt,
        drawerStyle: {
          backgroundColor: colors.card,
          width: 280,
        },
        drawerLabelStyle: {
          fontSize: 14,
          fontWeight: "600",
        },
        drawerItemStyle: {
          borderRadius: 8,
          marginHorizontal: 12,
        },
      }}
    >
      <Drawer.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="insidente"
        options={{
          title: "Incidents",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="warning" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="mapa"
        options={{
          title: "Map",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="map" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="notifications"
        options={{
          title: "Notifications",
          drawerItemStyle: {
            display: "none",
          },
          drawerIcon: ({ color, size }) => (
            <Ionicons name="notifications" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="unit"
        options={{
          title: "Units",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="car-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="settings"
        options={{
          title: "Settings",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },

  drawerScroll: {
    flex: 1,
  },

  drawerScrollContent: {
    paddingTop: 0,
  },

  profileHeader: {
    minHeight: 88,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  profileText: {
    flex: 1,
    marginLeft: 12,
  },

  profileName: {
    fontSize: 18,
    fontWeight: "700",
  },

  profileUnit: {
    fontSize: 12,
    marginTop: 4,
  },

  logoutButton: {
    height: 68,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 28,
  },

  logoutText: {
    color: "#B0002B",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 12,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },

  modalCard: {
    width: "100%",
    maxWidth: 340,
    borderRadius: 8,
    padding: 22,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },

  modalTitle: {
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 12,
  },

  modalMessage: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: 8,
  },

  confirmButton: {
    height: 32,
    borderRadius: 7,
    backgroundColor: "#D91B4C",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

  confirmText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },

  cancelButton: {
    height: 32,
    borderRadius: 7,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 9,
  },

  cancelText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
