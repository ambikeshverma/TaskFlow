import { Table, Badge, Text } from "@mantine/core";


const MembersTable = ({ data }) => {
  const members = data?.members?.map((member, index) => ({
    id: member._id,
    serial: index + 1,
    name: member.name,
    email: member.email,
    active: true,
  }));

  return (
    <Table striped highlightOnHover withTableBorder withColumnBorders>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>#</Table.Th>
          <Table.Th>Name</Table.Th>
          <Table.Th>Email</Table.Th>
          <Table.Th>Status</Table.Th>
        </Table.Tr>
      </Table.Thead>

      <Table.Tbody>
        {members?.map((member) => (
          <Table.Tr key={member.id}>
            <Table.Td>{member.serial}</Table.Td>
            <Table.Td>
              <Text fw={500}>{member.name}</Text>
            </Table.Td>
            <Table.Td>{member.email}</Table.Td>
            <Table.Td>
              <Badge color="green" variant="light">
                Active
              </Badge>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
};

export default MembersTable;