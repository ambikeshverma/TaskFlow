import {
  Card,
  Group,
  Skeleton,
  Stack,
} from "@mantine/core";

const ProjectCardSkeleton = () => {
  return (
    <Card
      shadow="md"
      padding="lg"
      radius="md"
      withBorder
      style={{
        minWidth: "280px",
        maxWidth: "320px",
        width: "100%",
      }}
    >
      <Stack gap="sm">
        <Group justify="space-between">
          <Skeleton height={20} width="60%" radius="sm" />
          <Skeleton height={20} width={70} radius="xl" />
        </Group>
        <Skeleton height={12} width="90%" />
        <Skeleton height={12} width="75%" />
        <Skeleton height={12} width="50%" />
        <Skeleton height={8} radius="xl" />
        <Group justify="space-between">
          <Skeleton height={12} width={80} />
          <Skeleton height={12} width={80} />
        </Group>
        <Group>
          <Skeleton height={30} width={30} radius="xl" />
          <Skeleton height={30} width={30} radius="xl" />
          <Skeleton height={30} width={30} radius="xl" />
        </Group>
        <Skeleton height={36} radius="md" />
      </Stack>
    </Card>
  );
};

export default ProjectCardSkeleton;