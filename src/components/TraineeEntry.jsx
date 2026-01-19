import { useState } from "react";
import { Stack, Title,Card , TextInput, Button, Group, Text, Alert } from "@mantine/core";

// Dummy quizzes for code validation
const dummyQuizzes = [
  {
    id: "123456",
    name: "Sample Quiz",
    topic: "Math",
    start: new Date(Date.now() + 60000), // starts in 1 min
    end: new Date(Date.now() + 3600000), // ends in 1 hour
    questions: [
      { q: "2+2?", options: ["3", "4", "5"], answer: 1 },
      { q: "5-3?", options: ["1", "2", "3"], answer: 1 },
    ],
  },
];

function getQuizById(id) {
  return dummyQuizzes.find(q => q.id === id);
}

export default function TraineeEntry() {
  const [quizCode, setQuizCode] = useState("");
  const [nickname, setNickname] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleEnterQuiz = () => {
    const found = getQuizById(quizCode);
    if (!found) {
      setError("Quiz not found");
      return;
    }
    setQuiz(found);
    setError("");
    setAnswers(Array(found.questions.length).fill(null));
  };

  const now = new Date();
  const canStart = quiz && now >= quiz.start && now <= quiz.end;
  const isEnded = quiz && now > quiz.end;

  // Auto-submit if quiz ended
  if (quiz && !submitted && isEnded) {
    setSubmitted(true);
  }

  if (!quiz) {
    return (
      <Stack align="center" justify="center" h="100vh" style={{ background: 'linear-gradient(135deg, #fdf6e3 0%, #e0eafc 100%)' }}>
        <Card shadow="xl" padding="xl" radius="lg" withBorder style={{ minWidth: 340, background: 'rgba(255,255,255,0.97)' }}>
          <Stack align="center" gap="md">
            <Title order={2} style={{ color: '#3b3b98', fontWeight: 700 }}>Enter Quiz</Title>
            <TextInput label="Quiz Code" value={quizCode} onChange={e => setQuizCode(e.target.value)} radius="md" size="md" style={{ width: 220 }} />
            <TextInput label="Nickname" value={nickname} onChange={e => setNickname(e.target.value)} radius="md" size="md" style={{ width: 220 }} />
            <Button onClick={handleEnterQuiz} disabled={!quizCode || !nickname} size="md" radius="md" variant="gradient" gradient={{ from: 'teal', to: 'lime' }}>Enter</Button>
            {error && <Alert color="red" style={{ width: '100%' }}>{error}</Alert>}
          </Stack>
        </Card>
      </Stack>
    );
  }

  if (!canStart && !isEnded) {
    return (
      <Stack align="center" justify="center" h="100vh" style={{ background: 'linear-gradient(135deg, #fdf6e3 0%, #e0eafc 100%)' }}>
        <Card shadow="xl" padding="xl" radius="lg" withBorder style={{ minWidth: 340, background: 'rgba(255,255,255,0.97)' }}>
          <Stack align="center" gap="md">
            <Title order={2} style={{ color: '#3b3b98', fontWeight: 700 }}>{quiz.name}</Title>
            <Text c="dimmed">Quiz will start at: {quiz.start.toLocaleString()}</Text>
          </Stack>
        </Card>
      </Stack>
    );
  }

  if (submitted) {
    return (
      <Stack align="center" justify="center" h="100vh" style={{ background: 'linear-gradient(135deg, #fdf6e3 0%, #e0eafc 100%)' }}>
        <Card shadow="xl" padding="xl" radius="lg" withBorder style={{ minWidth: 340, background: 'rgba(255,255,255,0.97)' }}>
          <Stack align="center" gap="md">
            <Title order={2} style={{ color: '#009432', fontWeight: 700 }}>Quiz Submitted!</Title>
            <Text>Thank you for participating, {nickname}.</Text>
          </Stack>
        </Card>
      </Stack>
    );
  }

  // Quiz in progress
  return (
    <Stack align="center" justify="center" h="100vh" style={{ background: 'linear-gradient(135deg, #fdf6e3 0%, #e0eafc 100%)' }}>
      <Card shadow="xl" padding="xl" radius="lg" withBorder style={{ minWidth: 380, background: 'rgba(255,255,255,0.97)' }}>
        <Stack align="center" gap="md">
          <Title order={2} style={{ color: '#3b3b98', fontWeight: 700 }}>{quiz.name}</Title>
          <Text c="dimmed">Topic: {quiz.topic}</Text>
          {quiz.questions.map((q, idx) => (
            <Card key={idx} shadow="sm" padding="md" radius="md" withBorder style={{ width: '100%', background: '#f8fafc' }}>
              <Stack gap="xs">
                <Text fw={600}>{idx + 1}. {q.q}</Text>
                <Group>
                  {q.options.map((opt, oidx) => (
                    <Button
                      key={oidx}
                      variant={answers[idx] === oidx ? "filled" : "outline"}
                      color={answers[idx] === oidx ? "teal" : "gray"}
                      onClick={() => setAnswers(a => { const na = [...a]; na[idx] = oidx; return na; })}
                      radius="md"
                      size="sm"
                    >
                      {opt}
                    </Button>
                  ))}
                </Group>
              </Stack>
            </Card>
          ))}
          <Button onClick={() => setSubmitted(true)} disabled={answers.includes(null)} size="md" radius="md" variant="gradient" gradient={{ from: 'teal', to: 'lime' }}>Submit</Button>
        </Stack>
      </Card>
    </Stack>
  );
}
