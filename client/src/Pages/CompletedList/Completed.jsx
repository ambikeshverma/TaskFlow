import { Card, Text, Badge, SimpleGrid, Loader } from "@mantine/core";
import axios from "axios";
import { useEffect, useState } from "react";

const Completed = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false)
  const token = localStorage.getItem("token");
     const fetchAllTasks = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}/tasks/user`,
           {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        ); // change URL if needed
        setTasks(res.data);
      } catch (error) {
        console.log(error.response?.data?.message || "Error fetching tasks");
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchAllTasks();
    }, []);

const completedTasks = tasks.filter((task) => task.status === "done");
  return (
    <SimpleGrid cols={3}>
      {loading ? (
          <Loader />
        ) : completedTasks.length === 0 ? (
          <Text c="dimmed">No Overdue Task</Text>
        ) : (completedTasks.map((task) => (
        <Card key={task._id} shadow="md" withBorder radius="lg">
          <Text fw={600}>{task.title}</Text>
          <Text size="sm">{task.description}</Text>
          <Badge color="green" mt="sm">
            Completed
          </Badge>
        </Card>
      )))}
    </SimpleGrid>
  );
};

export default Completed;