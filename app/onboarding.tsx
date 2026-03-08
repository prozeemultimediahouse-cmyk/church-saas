import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import Onboarding from "react-native-onboarding-swiper";

const SkipButton = ({ ...props }) => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={styles.buttonText}>Skip</Text>
  </TouchableOpacity>
);

const NextButton = ({ ...props }) => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={styles.buttonText}>Next</Text>
  </TouchableOpacity>
);

const DoneButton = ({ ...props }) => (
  <TouchableOpacity style={styles.button} {...props}>
    <Text style={styles.buttonText}>Start</Text>
  </TouchableOpacity>
);

export default function OnboardingScreen() {
  return (
    <Onboarding
      bottomBarHeight={150}
      SkipButtonComponent={SkipButton}
      NextButtonComponent={NextButton}
      DoneButtonComponent={DoneButton}
      onDone={() => router.replace("/login")}
      onSkip={() => router.replace("/login")}
      pages={[
        {
          backgroundColor: "#ffffff",
          image: (
            <Image
              source={require("../assets/images/onboard1.png")}
              style={styles.image}
            />
          ),
          title: "Welcome to Churchify",
          subtitle:
            "Manage your church members, pastors and workers easily from one platform.",
        },
        {
          backgroundColor: "#ffffff",
          image: (
            <Image
              source={require("../assets/images/onboard2.png")}
              style={styles.image}
            />
          ),
          title: "Manage Members",
          subtitle:
            "Keep track of members, pastors, departments and church workers.",
        },
        {
          backgroundColor: "#ffffff",
          image: (
            <Image
              source={require("../assets/images/onboard3.png")}
              style={styles.image}
            />
          ),
          title: "Track Church Finances",
          subtitle:
            "Monitor offerings, tithes and church finances in one secure system.",
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: 240,
    height: 240,
    resizeMode: "contain",
  },

  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#2563EB",
    borderRadius: 6,
    marginHorizontal: 10,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
});