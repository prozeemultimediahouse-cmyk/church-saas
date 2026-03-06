import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";
import { supabase } from "../supabaseClient";
export default function RegisterScreen() {
    const [churchName, setChurchName] = useState("")
const [adminName, setAdminName] = useState("")
const [email, setEmail] = useState("")
const [phone, setPhone] = useState("")
const [country, setCountry] = useState("")
const [password, setPassword] = useState("")
const handleRegister = async () => {

const { data, error } = await supabase.auth.signUp({
  email: email,
  password: password
})

if (error) {
  alert(error.message)
  return
}

const userId = data?.user?.id

await supabase.from('churches').insert([
{
  church_name: churchName,
  country: country,
  plan: "free"
}
])

await supabase.from('users').insert([
{
  name: adminName,
  email: email,
  role: "admin"
}
])

alert("Church account created successfully!")

}
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>Register Your Church</Text>

      <TextInput
placeholder="Church Name"
style={styles.input}
value={churchName}
onChangeText={setChurchName}
/>

      <TextInput
        placeholder="Admin Name"
        style={styles.input}
        value={adminName}
onChangeText={setAdminName}
      />

      <TextInput
        placeholder="Email Address"
        style={styles.input}
        value={email}
onChangeText={setEmail}
      />

      <TextInput
        placeholder="Phone Number"
        style={styles.input}
        value={phone}
onChangeText={setPhone}
      />

      <TextInput
        placeholder="Country"
        style={styles.input}
        value={country}
onChangeText={setCountry}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Create Church Account</Text>
      </TouchableOpacity>

      <Text style={styles.planText}>
        Free Plan Activated Automatically
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 14,
    borderRadius: 8,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  planText: {
    textAlign: "center",
    marginTop: 15,
    color: "gray",
  },
});