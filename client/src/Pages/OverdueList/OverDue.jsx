import { Card, Text, Badge, SimpleGrid, Loader } from "@mantine/core";
import axios from "axios";
import { useEffect, useState } from "react";

const OverDue = () => {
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
      );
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

   const today = new Date();
today.setHours(0, 0, 0, 0);

const overdueTasks = tasks.filter((p) => {
  if (!p.dueDate) return false;

  const due = new Date(p.dueDate);
  due.setHours(0, 0, 0, 0);

  const isOverdue = due < today;
  const isNotDone = p.status !== "done"; 

  return isOverdue && isNotDone;
});
  

  return (
    <SimpleGrid cols={3}>
     {loading ? (
    <Loader />
  ) : overdueTasks.length === 0 ? (
    <Text c="dimmed">No Overdue Task</Text>
  ) : (overdueTasks.map((task) => (
        <Card key={task._id} shadow="md" withBorder radius="lg">
          <Text fw={600}>{task.title}</Text>
          <Text size="sm">{task.description}</Text>
          <Badge color="red" mt="sm">
            Overdue
          </Badge>
        </Card>
      )))}
    </SimpleGrid>
  );
};

export default OverDue;