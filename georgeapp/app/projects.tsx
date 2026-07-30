import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const projectData = [
  {
    id: "1",
    title: "Modern Office Complex",
    location: "Nairobi",
    budget: "KES 120 Million",
    status: "Completed",
    date: "March 2026",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356df?w=800",
  },
  {
    id: "2",
    title: "Luxury Apartments",
    location: "Mombasa",
    budget: "KES 80 Million",
    status: "In Progress",
    date: "August 2026",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
  },
  {
    id: "3",
    title: "Shopping Mall",
    location: "Kisumu",
    budget: "KES 250 Million",
    status: "Planning",
    date: "January 2027",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",
  },
  {
    
      id: "4",
      title: "Highway Bridge",
      location: "",
      budget: "KES 500 Million",
      status: "Completed",
      date: "December 2025",
      image:
        "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800",
    },

];

export default function ProjectsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredProjects = projectData.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  const statusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "#4CAF50";
      case "In Progress":
        return "#FF9800";
      default:
        return "#1565C0";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our Projects</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={22} color="#666" />
        <TextInput
          placeholder="Search projects..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Projects */}
      <FlatList
        data={filteredProjects}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 90 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>

              <Text style={styles.info}>📍 {item.location}</Text>
              <Text style={styles.info}>📅 {item.date}</Text>
              <Text style={styles.info}>💰 {item.budget}</Text>

              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: statusColor(item.status) },
                ]}
              >
                <Text style={styles.statusText}>{item.status}</Text>
              </View>

              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>View Details</Text>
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
          <Ionicons name="business" size={28} color="#1565C0" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/services")}>
          <Ionicons name="construct-outline" size={28} color="#888" />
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
    padding: 20,
    alignItems: "center",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    elevation: 3,
  },

  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    marginLeft: 10,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 18,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 200,
  },

  content: {
    padding: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 10,
  },

  info: {
    fontSize: 15,
    color: "#666",
    marginBottom: 6,
  },

  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginVertical: 10,
  },

  statusText: {
    color: "#fff",
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#FF9800",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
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