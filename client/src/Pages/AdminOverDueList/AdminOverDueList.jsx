import { Card, Text, Badge, Stack, SimpleGrid, Group } from "@mantine/core";
import axios from "axios";
import { useEffect, useState } from "react";
import ProjectCardSkeleton from "../../Components/ProjectCardSkeleton/ProjectCardSkeleton";

const AdminOverDueList = () => {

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

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const overdueProjects = projects.filter((p) => {
    if (!p.dueDate) return false;

    const due = new Date(p.dueDate);
    due.setHours(0, 0, 0, 0);

    return due < today; // expired
  });

  return (
    <Stack>
        <Stack bg="lightBlue" p="md" justify="centre">
          <Text c="darkBlue" size="xl" fw={700}>Expired Projects</Text>
        </Stack>
    
    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md" p="lg">
      {loading?<>
      <ProjectCardSkeleton></ProjectCardSkeleton>
      <ProjectCardSkeleton></ProjectCardSkeleton>
      <ProjectCardSkeleton></ProjectCardSkeleton>
      </>
      : overdueProjects.length==0?<Text c="dimmed">No Project are Expired</Text>: overdueProjects.map((project, index) => (
        <Card key={index} shadow="sm" radius="lg" p="md" withBorder>
          <Stack gap={4}>
            <Text fw={600}>{project.name}</Text>

            <Text size="sm" c="dimmed" lineClamp={2}>
              {project.description || "No description"}
            </Text>
            <Group mb="md">
            <Text size="xs" c="red">Due: {!project.dueDate?"ASAP": new Date(project.dueDate).toLocaleDateString()}</Text>
            <Text size="xs" c="dimmed">
               Created: {new Date(project.createdAt).toLocaleDateString()}
             </Text>
             </Group>
            <Badge color="red" variant="light">
              Expired
            </Badge>
          </Stack>
        </Card>
      ))}
    </SimpleGrid>
    </Stack>
  );
};

export default AdminOverDueList;