import { useState } from "react";
import { Button, Stack, Title,Card, TextInput, Group, Table, Modal, Text } from "@mantine/core";
import { DateTimePicker } from '@mantine/dates';

// Dummy quizzes state for demonstration
const initialQuizzes = [
  {
    id: "123456",
    name: "Sample Quiz",
    topic: "Math",
    start: new Date(Date.now() + 60000), // starts in 1 min
    end: new Date(Date.now() + 3600000), // ends in 1 hour
  },
];


export default function AdminDashboard() {
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: "", topic: "", start: null, end: null });

  const handleCreate = () => {
    const newQuiz = {
      id: Math.floor(100000 + Math.random() * 900000).toString(),
      name: form.name,
      topic: form.topic,
      start: form.start,
      end: form.end,
    };
    setQuizzes([...quizzes, newQuiz]);
    setModalOpen(false);
    setForm({ name: "", topic: "", start: null, end: null });
  };

  return (
    <Stack align="center" justify="center" h="100vh" style={{ background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)' }}>
      <Card shadow="xl" padding="xl" radius="lg" withBorder style={{ minWidth: 420, background: 'rgba(255,255,255,0.98)' }}>
        <Stack gap="md">
          <Group justify="space-between" mb="sm">
            <Title order={2} style={{ color: '#341f97', fontWeight: 700 }}>All Quizzes</Title>
            <Button size="md" variant="gradient" gradient={{ from: 'indigo', to: 'cyan' }} radius="md" onClick={() => setModalOpen(true)}>
              Create New Quiz
            </Button>
          </Group>
          <Table striped highlightOnHover withTableBorder withColumnBorders>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Name</Table.Th>
                <Table.Th>Topic</Table.Th>
                <Table.Th>Start</Table.Th>
                <Table.Th>End</Table.Th>
                <Table.Th>Quiz Code</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {quizzes.map((q) => (
                <Table.Tr key={q.id}>
                  <Table.Td>{q.name}</Table.Td>
                  <Table.Td>{q.topic}</Table.Td>
                  <Table.Td>{q.start.toLocaleString()}</Table.Td>
                  <Table.Td>{q.end.toLocaleString()}</Table.Td>
                  <Table.Td><Text fw={700} c="blue.7" style={{ letterSpacing: 1 }}>{q.id}</Text></Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Stack>
      </Card>
      <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title={<Title order={4}>Create New Quiz</Title>} centered>
        <Card shadow="md" padding="md" radius="md" withBorder style={{ background: 'rgba(255,255,255,0.98)' }}>
          <Stack gap="sm">
            <TextInput label="Quiz Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} radius="md" size="md" />
            <TextInput label="Quiz Topic" value={form.topic} onChange={e => setForm(f => ({ ...f, topic: e.target.value }))} radius="md" size="md" />
            <DateTimePicker label="Start Time" value={form.start} onChange={val => setForm(f => ({ ...f, start: val }))} radius="md" size="md" />
            <DateTimePicker label="End Time" value={form.end} onChange={val => setForm(f => ({ ...f, end: val }))} radius="md" size="md" />
            <Button onClick={handleCreate} disabled={!form.name || !form.topic || !form.start || !form.end} size="md" radius="md" variant="gradient" gradient={{ from: 'indigo', to: 'cyan' }}>Create</Button>
          </Stack>
        </Card>
      </Modal>
    </Stack>
  );
}
