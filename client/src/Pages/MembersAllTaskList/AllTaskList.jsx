import { useEffect, useState } from "react";
import {
  Card,
  Text,
  Button,
  Modal,
  Textarea,
  Select,
  Badge,
  SimpleGrid,
  Stack,
  Group,
} from "@mantine/core";
import axios from "axios";
import ProjectCardSkeleton from '../../Components/ProjectCardSkeleton/ProjectCardSkeleton'
import { toast } from "react-toastify";

const AllTasksList = () => {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");
   const [loading, setLoading] = useState(false);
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

  const [opened, setOpened] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [commitMsg, setCommitMsg] = useState("");
  const [status, setStatus] = useState("")

const handleCommitMsg = async()=>{
  try{
    setLoading(true)
    const res = await axios.post(`${import.meta.env.VITE_BACKEND_URI}/tasks/${selectedTask._id}/commit`,{message:commitMsg,status},
         {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTasks((prev) =>
      prev.map((task) =>
        task._id === selectedTask._id
          ? {
              ...task,
              status: status || task.status,
              commits: res.data.commits, 
            }
          : task
      )
    );
      toast.success("Message commit successfully")
      setLoading(false)
  }catch(err){
    console.log(err.response?.data || "Something went wrong")
  }finally{
    setLoading(false)
  }
}

  const openModal = (task) => {
    setSelectedTask(task);
    setOpened(true);
  };

  const handleCommit = () => {
    handleCommitMsg();
    setCommitMsg("");
    setOpened(false);
  };

  return (
    <>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {loading? <>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        </>:tasks && tasks.map((task) => (
          <Card
            key={task._id}
            shadow="md"
            radius="lg"
            padding="lg"
            withBorder
            style={{
              height: "230px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Stack gap={4}>
              <Text fw={600} size="lg" lineClamp={1}>
                {task.title}
              </Text>

              <Text size="sm" c="dimmed" lineClamp={2}>
                {task.description}
              </Text>

              <Group mt="xs">
                <Badge color={
          task.status === "done" ? "green" :
          task.status === "in-progress" ? "orangered" : "gray"
        }>{task.status}</Badge>
                <Text size="s" c="red">Due Date : {new Date(task.dueDate).toDateString()}
                </Text>
              </Group>
            </Stack>

            <Button
              fullWidth
              mt="md"
              radius="md"
              onClick={() => openModal(task)}
            >
              Add Commit
            </Button>
          </Card>
        ))}
      </SimpleGrid>
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Add Commit"
        centered
      >
        <Select
                  mt="md"
                  label="Status"
                  data={[
                    { value: "todo", label: "Todo" },
                    { value: "in-progress", label: "In Progress" },
                    { value: "done", label: "Done" },
                  ]}
                  value={status}
                  onChange={setStatus}
                />
        <Textarea
        mt="md"
          placeholder="Write your progress update..."
          value={commitMsg}
          onChange={(e) => setCommitMsg(e.target.value)}
          minRows={3}
        />

        <Button fullWidth mt="md" onClick={handleCommit}>
          Submit Commit
        </Button>
      </Modal>
    </>
  );
};

export default AllTasksList;