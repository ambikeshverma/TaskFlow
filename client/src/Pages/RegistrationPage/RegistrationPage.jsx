import {
  Paper,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Checkbox,
  Anchor,
  Stack,
  Title,
  Select,
} from "@mantine/core";
import axios from "axios";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const RegistrationPage = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "member",
    terms: false,
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async() => {

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

      try {
    const res = await axios.post(
      `${import.meta.env.VITE_BACKEND_URI}/auth/register`,
      {
        name: form.name,
        email: form.email,
        password: form.password,
        role:form.role
      }
    );

            
            navigate('/')
            toast.success(`Register Successfully`)
  } catch (err) {
    toast.error(err.response?.data?.message || "Signup failed");
    console.log(err.response.data)
  }
}; 

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f8f9fa"
    }}>

      <Paper shadow="md" p="xl" radius="md" w={400}>
        <Title order={2} align="center" mb="xs">
          Create Account
        </Title>
        <Text size="sm" c="dimmed" align="center" mb="md">
          Start managing your projects
        </Text>

        <Stack>
          <TextInput
            label="Full Name"
            placeholder="Enter your name"
            required
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
          <TextInput
            label="Email"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
          <Select
            label="Role"
            data={["admin", "member"]}
            value={form.role}
            onChange={(value) => handleChange("role", value)}
          />
          <PasswordInput
            label="Password"
            placeholder="Create password"
            required
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
          <PasswordInput
            label="Confirm Password"
            placeholder="Re-enter password"
            required
            value={form.confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
          />
          <Checkbox
            label="I agree to the Terms & Conditions"
            checked={form.terms}
            onChange={(e) => handleChange("terms", e.target.checked)}
          />
          <Button fullWidth mt="sm" onClick={handleSubmit}>
            Sign Up
          </Button>

          <Text size="sm" align="center">
            Already have an account?{" "}
            <Anchor>
              Login
            </Anchor>
          </Text>

        </Stack>
      </Paper>
    </div>
  );
};

export default RegistrationPage;