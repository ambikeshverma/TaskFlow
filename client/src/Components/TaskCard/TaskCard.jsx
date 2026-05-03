import {
  Card,
  Text,
  Badge,
  Group,
  Button,
  Divider,
} from "@mantine/core";

import {
  IconCalendar,
  IconFlag,
  IconChecklist,
} from "@tabler/icons-react";

const TaskCard = ({ task, role,setSelectedTask,openCommitModalChild,closeCommitModal }) => {
  const {
    title,
    description,
    status,
    assignedTo,
    priority,
    dueDate,
    createdAt,
  } = task;
  const openModalAndsetTask = (commits)=>{
     setSelectedTask(commits)
     openCommitModalChild()
  }
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Group justify="space-between" mb="xs">
        <Group gap={5}>
          <IconChecklist size={18} />
          <Text fw={600}>{title}</Text>
        </Group>

        <Badge color={
          status === "done" ? "green" :
          status === "in-progress" ? "blue" : "gray"
        }>
          {status}
        </Badge>
      </Group>
      <Text size="sm" c="dimmed" mb="sm">
        {description}
      </Text>
      <Group justify="space-between" mb="sm">
        <Group gap={5}>
          <IconFlag size={16} />
          <Badge color={
            priority === "high" ? "red" :
            priority === "medium" ? "yellow" : "green"
          }>
            {priority}
          </Badge>
        </Group>
       
        <Group gap={10}>
          <Group gap={5}>
            <IconCalendar size={14} />
            <Text size="xs">Due: { new Date (dueDate).toLocaleDateString()}
             
            </Text>
          </Group>

          <Text size="xs" c="dimmed">
            Created: {new Date(createdAt).toLocaleDateString()}
          </Text>
        </Group>
      </Group>
      <Text fw={400}>Assigned To  : {assignedTo?.name}</Text>

      <Divider my="sm" />
      <Group justify="space-between">
        <Group>
          <Button size="xs" variant="light" onClick={()=>openModalAndsetTask(task.commits)} >
            View Commits
          </Button>

          {role === "Admin" && (
            <Button size="xs">
              Edit
            </Button>
          )}
        </Group>

      </Group>

    </Card>
  );
};

export default TaskCard;