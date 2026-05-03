import { Card,Stack, Text, Badge, Group, Progress, Avatar, Button } from "@mantine/core";
import { useNavigate } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const {
    name,
    description,
    totalTasks,
    completedTasks,
    dueDate,
    members,
    createdAt,
    _id
  } = project;
const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
const navigate = useNavigate();
  return (
    <Card shadow="md" padding="lg" radius="md" withBorder style={{
    minWidth: "280px",
    maxWidth: "320px",
    width: "100%",
  }} >
      <Group justify="space-between" mb="xs">
        <Text fw={600} size="lg">{name}</Text>
        <Badge
  color={
    totalTasks === 0
      ? "gray"
      : completedTasks === totalTasks
      ? "green"
      : "yellow"
  }
>
  {totalTasks === 0
    ? "No Tasks"
    : completedTasks === totalTasks
    ? "Completed"
    : "Active"}
</Badge>
      </Group>

      <Text size="sm" c="dimmed" mb="sm">
        {description}
      </Text>
      <Text size="sm" mb={5}> 
        Progress: {progress}%
      </Text>
      <Progress value={progress} radius="xl" mb="sm" />

      <Group justify="space-between" mb="sm">
        <Text size="sm">Tasks: {completedTasks}/{totalTasks}</Text>
        <Text size="xs" c="red">Due: {!dueDate?"ASAP": new Date(dueDate).toLocaleDateString()}</Text>
        <Text size="xs" c="dimmed">
            Created: {new Date(createdAt).toLocaleDateString()}
          </Text>
      </Group>

      <Stack mb="md" gap={0} >
        {members.length>0? members.map((member, index) => (<>
          <Avatar key={index} src={member.avatar} radius="xl"/>
          <Text size="sm" >{member.name}</Text>
          </>
        )):<Text mb="md" mt="md" size="md" c="red">No members are add yet!</Text>
        }
      </Stack>

      <Button fullWidth variant="light" onClick={()=>navigate(`/admin/task/${_id}`)} color="orangered">
        View Project
      </Button>

    </Card>
  );
};

export default ProjectCard;