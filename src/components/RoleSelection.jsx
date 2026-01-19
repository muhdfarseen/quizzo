
import { useNavigate } from "react-router";
import { Button, Stack, Title, Card, Group, Text } from "@mantine/core";


export default function RoleSelection() {
  const navigate = useNavigate();
  return (
    <Stack align="center" justify="center" h="100vh" style={{ background: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)' }}>
      <Card shadow="xl" padding="xl" radius="lg" withBorder style={{ minWidth: 340, background: 'rgba(255,255,255,0.95)' }}>
        <Stack align="center" gap="md">
          <Title order={1} style={{ fontWeight: 800, letterSpacing: 1, color: '#5f27cd' }}>Quizzo</Title>
          <Text c="dimmed" size="lg" mb="md">Select your role to continue</Text>
          <Group grow>
            <Button size="md" variant="gradient" gradient={{ from: 'indigo', to: 'cyan' }} radius="md" onClick={() => navigate("/admin")}>Admin</Button>
            <Button size="md" variant="gradient" gradient={{ from: 'teal', to: 'lime' }} radius="md" onClick={() => navigate("/trainee")}>Trainee</Button>
          </Group>
        </Stack>
      </Card>
    </Stack>
  );
}
