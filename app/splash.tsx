import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

export default function Splash() {

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      router.replace("/onboarding");
    }, 2500);

    return () => clearTimeout(timer);

  }, []);

  return (
    <View style={styles.container}>

      <Animated.View style={{ opacity: fadeAnim }}>
        <Text style={styles.logo}>Churchify</Text>

        <Text style={styles.tagline}>
          Smart Church Management Platform
        </Text>
      </Animated.View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff"
  },

  logo: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 10
  },

  tagline: {
    fontSize: 16,
    color: "#666"
  }

});