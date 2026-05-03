import { Card, Text, SimpleGrid,Group, Stack, Progress } from "@mantine/core";
import {
  IconFolder,
  IconCheck,
  IconClock,
  IconChartBar,
} from "@tabler/icons-react";
import axios from "axios";
import { useEffect, useState } from "react";


const ProjectStats = () => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)


  const fetchProjects = async () => {
  try {
    const token = localStorage.getItem("token");
    setLoading(true);
    const res = await axios.get(
      `${import.meta.env.VITE_BACKEND_URI}/projects/read`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setLoading(false)
    setProjects(res.data);
  } catch (err) {
    console.error(err);
  }finally{
    setLoading(false)
  }
};
useEffect(() => {
  fetchProjects();
}, []);

  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (p) => p.totalTasks > 0 && p.totalTasks === p.completedTasks
  ).length;

  const activeProjects = projects.filter((p) => {
  const isActive = p.totalTasks > p.completedTasks;

  const isNotOverdue =
    !p.dueDate || new Date(p.dueDate) >= new Date();

  return isActive && isNotOverdue;
}).length;

  const completionRate =
    totalProjects > 0
      ? Math.round((completedProjects / totalProjects) * 100)
      : 0;

  return (
    <Stack >
      <Stack bg="lightBlue" p="md" justify="centre">
        <Text c="darkBlue" size="xl" fw={700}>Project Status</Text>
      </Stack>
     <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md" p="lg">
      <Card shadow="sm" radius="lg" p="md" withBorder>
        <Group justify="space-between">
          <Stack gap={2}>
            <Text size="sm" c="dimmed">Total Projects</Text>
            <Text size="xl" fw={700}>{totalProjects}</Text>
          </Stack>
          <IconFolder size={28} color="#4dabf7" />
        </Group>
      </Card>
      <Card shadow="sm" radius="lg" p="md" withBorder>
        <Group justify="space-between">
          <Stack gap={2}>
            <Text size="sm" c="dimmed">Completed</Text>
            <Text size="xl" fw={700} c="green">
              {completedProjects}
            </Text>
          </Stack>
          <IconCheck size={28} color="green" />
        </Group>
      </Card>

      <Card shadow="sm" radius="lg" p="md" withBorder>
        <Group justify="space-between">
          <Stack gap={2}>
            <Text size="sm" c="dimmed">Active</Text>
            <Text size="xl" fw={700} c="yellow">
              {activeProjects}
            </Text>
          </Stack>
          <IconClock size={28} color="orange" />
        </Group>
      </Card>

      <Card shadow="sm" radius="lg" p="md" withBorder>
        <Stack gap="xs">
          <Group justify="space-between">
            <Text size="sm" c="dimmed">Completion Rate</Text>
            <IconChartBar size={24} color="#845ef7" />
          </Group>

          <Text size="xl" fw={700}>
            {completionRate}%
          </Text>

          <Progress
            value={completionRate}
            color={completionRate === 100 ? "green" : "blue"}
          />
        </Stack>
      </Card>

    </SimpleGrid>
    </Stack>
  );
};

export default ProjectStats;