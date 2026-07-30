import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const services = [
  {
    id: "1",
    title: "Building Construction",
    icon: "business",
  },
  {
    id: "2",
    title: "Renovation",
    icon: "build",
  },
  {
    id: "3",
    title: "Architecture",
    icon: "home",
  },
  {
    id: "4",
    title: "Engineering",
    icon: "engineering",
  },
];

const projects = [
  {
    id: "1",
    title: "Modern Office",
    location: "Nairobi",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
  },
  {
    id: "2",
    title: "Luxury Apartments",
    location: "Mombasa",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
  },
  {
    id: "3",
    title: "Shopping Mall",
    location: "Kisumu",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.company}>BuildMaster</Text>
            <Text style={styles.subtitle}>Building the Future</Text>
          </View>

          <TouchableOpacity>
            <Ionicons
              name="notifications-outline"
              size={28}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* Hero */}
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200",
          }}
          style={styles.heroImage}
        />

        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Quality Construction Services
          </Text>

          <Text style={styles.heroText}>
            We build homes, offices, apartments, schools and commercial
            buildings with excellence.
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Get a Quote</Text>
          </TouchableOpacity>
        </View>

        {/* Statistics */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>250+</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Years</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>120</Text>
            <Text style={styles.statLabel}>Workers</Text>
          </View>
        </View>

        {/* Services */}
        <Text style={styles.sectionTitle}>Our Services</Text>

        <View style={styles.servicesContainer}>
          {services.map((item) => (
            <View key={item.id} style={styles.serviceCard}>
              <MaterialIcons
                name={item.icon as any}
                size={38}
                color="#ff9800"
              />
              <Text style={styles.serviceTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* Featured Projects */}
        <Text style={styles.sectionTitle}>Featured Projects</Text>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={projects}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.projectCard}>
              <Image
                source={{ uri: item.image }}
                style={styles.projectImage}
              />

              <View style={{ padding: 12 }}>
                <Text style={styles.projectTitle}>{item.title}</Text>

                <Text style={styles.projectLocation}>
                  📍 {item.location}
                </Text>
              </View>
            </View>
          )}
        />

        {/* Contact */}
        <TouchableOpacity style={styles.contactButton}>
          <Ionicons name="call" size={22} color="#fff" />
          <Text style={styles.contactText}>Contact Us</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation */}
      {/* Bottom Navigation */}
<View style={styles.bottomNav}>
  <TouchableOpacity onPress={() => router.push("/home")}>
    <Ionicons name="home" size={28} color="#0B3D91" />
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/projects")}>
    <Ionicons name="business" size={28} color="#888" />
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/services")}>
    <Ionicons name="construct" size={28} color="#888" />
  </TouchableOpacity>

  <TouchableOpacity onPress={() => router.push("/profile")}>
    <Ionicons name="person" size={28} color="#888" />
  </TouchableOpacity>
</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },

  header: {
    backgroundColor: "#0B3D91",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },

  company: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#ddd",
    marginTop: 4,
  },

  heroImage: {
    width: "100%",
    height: 220,
  },

  heroCard: {
    backgroundColor: "#fff",
    margin: 18,
    padding: 18,
    borderRadius: 15,
    elevation: 5,
  },

  heroTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
  },

  heroText: {
    color: "#666",
    marginTop: 10,
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#ff9800",
    marginTop: 18,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 15,
  },

  statCard: {
    backgroundColor: "#fff",
    width: 100,
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0B3D91",
  },

  statLabel: {
    color: "#666",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    margin: 18,
  },

  servicesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
  },

  serviceCard: {
    backgroundColor: "#fff",
    width: 150,
    height: 120,
    marginBottom: 18,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  serviceTitle: {
    marginTop: 10,
    textAlign: "center",
    fontWeight: "600",
  },

  projectCard: {
    width: 260,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginLeft: 18,
    marginBottom: 20,
    overflow: "hidden",
    elevation: 4,
  },

  projectImage: {
    width: "100%",
    height: 160,
  },

  projectTitle: {
    fontWeight: "bold",
    fontSize: 18,
  },

  projectLocation: {
    color: "#666",
    marginTop: 5,
  },

  contactButton: {
    backgroundColor: "#0B3D91",
    margin: 20,
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  contactText: {
    color: "#fff",
    marginLeft: 10,
    fontSize: 18,
    fontWeight: "bold",
  },

  bottomNav: {
    height: 70,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
}); 