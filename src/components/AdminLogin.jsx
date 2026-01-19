import { useState } from "react";
import { Stack, Title, TextInput, Button, Alert, Card, Group, Text } from "@mantine/core";

export default function ({ onLogin }){
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const ADMIN_PASSWORD = "admin123"; 

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      onLogin();
    } else {
      setError("Incorrect password");
    }
  };

  return (
    <Stack align="center" justify="center" h="100vh" style={{ background: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)' }}>
      <Card shadow="xl" padding="xl" radius="lg" withBorder style={{ minWidth: 340, background: 'rgba(255,255,255,0.97)' }}>
        <Stack align="center" gap="md">
          <Title order={2} style={{ color: '#222f3e', fontWeight: 700 }}>Admin Login</Title>
          <Text c="dimmed" size="md">Enter the admin password to continue</Text>
          <TextInput
            label="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            radius="md"
            size="md"
            style={{ width: 220 }}
          />
          <Button onClick={handleLogin} disabled={!password} size="md" radius="md" variant="gradient" gradient={{ from: 'indigo', to: 'cyan' }}>Login</Button>
          {error && <Alert color="red" style={{ width: '100%' }}>{error}</Alert>}
        </Stack>
      </Card>
    </Stack>
  );
}