import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const services = [
  {
    id: "1",
    title: "Building Construction",
    icon: "business",
    description:
      "Complete residential and commercial building construction services.",
    price: "Starting from KES 2M",
    rating: "4.9",
  },
  {
    id: "2",
    title: "House Renovation",
    icon: "home-repair-service",
    description:
      "Modern renovations, remodeling and interior upgrades.",
    price: "Starting from KES 300K",
    rating: "4.8",
  },
  {
    id: "3",
    title: "Architectural Design",
    icon: "architecture",
    description:
      "Professional building plans, 3D designs and blueprints.",
    price: "Starting from KES 150K",
    rating: "5.0",
  },
  {
    id: "4",
    title: "Civil Engineering",
    icon: "engineering",
    description:
      "Roads, bridges and infrastructure engineering solutions.",
    price: "Custom Quote",
    rating: "4.9",
  },
  {
    id: "5",
    title: "Electrical Installation",
    icon: "electrical-services",
    description:
      "Safe electrical wiring and power installation services.",
    price: "Starting from KES 100K",
    rating: "4.7",
  },
  {
    id: "6",
    title: "Plumbing Services",
    icon: "plumbing",
    description:
      "Professional plumbing installation and maintenance.",
    price: "Starting from KES 80K",
    rating: "4.8",
  },
];

export default function ServicesScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(search.toLowerCase())
  );

  const requestService = (service: string) => {
    Alert.alert(
      "Request Service",
      `You selected ${service}. Our team will contact you shortly.`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our Services</Text>
        <Text style={styles.headerSubtitle}>
          Quality Construction Solutions
        </Text>
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={22} color="#777" />
        <TextInput
          placeholder="Search services..."
          style={styles.input}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Services List */}
      <FlatList
        data={filteredServices}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.iconContainer}>
              <MaterialIcons
                name={item.icon as any}
                size={45}
                color="#1565C0"
              />
            </View>

            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>

              <Text style={styles.description}>
                {item.description}
              </Text>

              <Text style={styles.price}>
                💰 {item.price}
              </Text>

              <Text style={styles.rating}>
                ⭐ {item.rating}/5
              </Text>

              <TouchableOpacity
                style={styles.button}
                onPress={() => requestService(item.title)}
              >
                <Text style={styles.buttonText}>
                  Request Service
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push("/home")}>
          <Ionicons name="home-outline" size={28} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/projects")}>
          <Ionicons name="business-outline" size={28} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/services")}>
          <Ionicons name="construct" size={28} color="#1565C0" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/profile")}>
          <Ionicons name="person-outline" size={28} color="#888" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },

  header: {
    backgroundColor: "#1565C0",
    paddingVertical: 20,
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },

  headerSubtitle: {
    color: "#E3F2FD",
    marginTop: 5,
    fontSize: 15,
  },

  searchBox: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 15,
    borderRadius: 12,
    alignItems: "center",
    paddingHorizontal: 15,
    elevation: 3,
  },

  input: {
    flex: 1,
    padding: 12,
    marginLeft: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    elevation: 4,
  },

  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 70,
  },

  content: {
    flex: 1,
    marginLeft: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
  },

  description: {
    color: "#666",
    marginVertical: 8,
    lineHeight: 20,
  },

  price: {
    color: "#1565C0",
    fontWeight: "bold",
    marginBottom: 5,
  },

  rating: {
    color: "#FF9800",
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#FF9800",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 70,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
});