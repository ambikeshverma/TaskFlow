import {
  Paper,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Checkbox,
  Anchor,
  Divider,
  Stack,
  Group,
  Title,
} from "@mantine/core";
import axios from 'axios'
import { useState } from "react";
import { Loader } from '@mantine/core';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate();

  const handleLogin = async()=>{
        setLoading(true)
        try{
            const res = await axios.post(`${import.meta.env.VITE_BACKEND_URI}/auth/login`,{email,password})
            const token = res.data.token
            const user = res.data.user
            localStorage.setItem("token",token)
            localStorage.setItem("user", JSON.stringify(user))
            if(res.data.user.role === "admin"){
              navigate('/admin')
            }else if (res.data.user.role === "member"){
              navigate('/member-panel')
            }else{
              navigate('/')
            }
            toast.success(`Login Successfully`)
            setEmail("")
            setPassword("")
          }catch(err){
            toast.error(err.response?.data?.msg || "Something Went Wrong")
          }finally{
            setLoading(false)
          }
      }
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f8f9fa"
    }}>

      <Paper shadow="md" p="xl" radius="md" w={400}>

        {/* Branding */}
        <Title order={2} align="center" mb="xs">
          TaskFlow
        </Title>
        <Text size="sm" c="dimmed" align="center" mb="md">
          Login to your account
        </Text>

        <Stack>
          <TextInput
            label="Email"
            placeholder="you@example.com"
            required
            onChange={(e)=>setEmail(e.target.value)}
            value={email}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            required
            onChange={(e)=>setPassword(e.target.value)}
            value={password}
          />

          <Group justify="space-between">
            <Checkbox label="Remember me" />
            <Anchor size="sm">
              Forgot password?
            </Anchor>
          </Group>
          <Button fullWidth mt="sm" onClick={handleLogin}>
            {loading?<Loader size={25} color='white'></Loader>:"Login"}
          </Button>
          <Divider label="OR" labelPosition="center" />
          <Button variant="default" fullWidth>
            Continue with Google
          </Button>
          <Text size="sm" align="center">
            Don’t have an account?{" "}
            <Anchor onClick={()=>navigate('/register')}>
              Sign up
            </Anchor>
          </Text>

        </Stack>
      </Paper>
    </div>
  );
};

export default LoginPage;