import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const router = useRouter();

  const handleEdit = () => {
    Alert.alert("Edit Profile", "Edit profile feature coming soon.");
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => router.replace("/"),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Company Profile</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Image
            source={{
              uri: "https://picsum.photos/200",
            }}
            style={styles.avatar}
          />

          <Text style={styles.companyName}>
            BuildMaster Construction
          </Text>

          <Text style={styles.role}>
            Building Your Future
          </Text>
        </View>

        {/* Information */}
        <View style={styles.infoCard}>

          <View style={styles.infoRow}>
            <Ionicons name="mail" size={22} color="#1565C0" />
            <Text style={styles.infoText}>
              info@buildmaster.com
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="call" size={22} color="#1565C0" />
            <Text style={styles.infoText}>
              +254 712 345 678
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="location" size={22} color="#1565C0" />
            <Text style={styles.infoText}>
              Nairobi, Kenya
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="globe" size={22} color="#1565C0" />
            <Text style={styles.infoText}>
            </Text>
          </View>

        </View>

        {/* About */}
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>
            About Company
          </Text>

          <Text style={styles.aboutText}>
            BuildMaster Construction specializes in residential,
            commercial, and infrastructure development. We are committed
            to delivering quality construction services with innovation,
            safety, and excellence.
          </Text>
        </View>

        {/* Buttons */}

        <TouchableOpacity
          style={styles.editButton}
          onPress={handleEdit}
        >
          <Ionicons name="create-outline" size={22} color="white" />
          <Text style={styles.buttonText}>
            Edit Profile
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={22} color="white" />
          <Text style={styles.buttonText}>
            Logout
          </Text>
        </TouchableOpacity>

      </ScrollView>
      {/* Bottom Navigation */}
<View style={styles.bottomNav}>
  <TouchableOpacity onPress={() => router.push("/home")}>
    <Ionicons name="home" size={28} color="#888" />
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/projects")}>
    <Ionicons name="business" size={28} color="#888" />
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/services")}>
    <Ionicons name="construct" size={28} color="#888" />
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/profile")}>
    <Ionicons name="person" size={28} color="#0B3D91" />
  </TouchableOpacity>
</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  header: {
    backgroundColor: "#1565C0",
    paddingVertical: 20,
    alignItems: "center",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  profileCard: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 15,
    alignItems: "center",
    padding: 25,
    elevation: 5,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  bottomNav: {
    height: 70,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#ddd",
    elevation: 10,
  },

  companyName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222",
  },

  role: {
    color: "#FF9800",
    fontSize: 16,
    marginTop: 5,
  },

  infoCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    elevation: 3,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  infoText: {
    marginLeft: 15,
    fontSize: 16,
    color: "#444",
  },

  aboutCard: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 15,
    padding: 20,
    elevation: 3,
  },

  aboutTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1565C0",
  },

  aboutText: {
    color: "#555",
    fontSize: 15,
    lineHeight: 24,
  },

  editButton: {
    backgroundColor: "#1565C0",
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  logoutButton: {
    backgroundColor: "#E53935",
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
    marginLeft: 10,
  },

});