import { Table, Skeleton } from '@mantine/core';

const TableSkeleton = () => {
  return Array(7)
    .fill(0)
    .map((_, index) => (
      <Table.Tr key={index}>
        <Table.Td><Skeleton height={40} radius="sm" /></Table.Td>
        <Table.Td><Skeleton height={40} radius="sm" /></Table.Td>
        <Table.Td><Skeleton height={40} radius="sm" /></Table.Td>
        <Table.Td><Skeleton height={40} radius="sm" /></Table.Td>
        <Table.Td><Skeleton height={40} radius="sm" /></Table.Td>
        <Table.Td><Skeleton height={40} radius="sm" /></Table.Td>
        <Table.Td><Skeleton height={40} radius="sm" /></Table.Td>
      </Table.Tr>
    ));
};

export default TableSkeleton;