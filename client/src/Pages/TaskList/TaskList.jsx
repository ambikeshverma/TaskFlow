import { useEffect } from 'react';
import {
  Modal,
  TextInput,
  Textarea,
  Button,
  Select,
  Group,
  Text,
  Loader,
  Table,
  Badge
} from "@mantine/core";
import TaskCard from '../../Components/TaskCard/TaskCard'
import styles from './TaskList.module.css'
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import {toast} from 'react-toastify'
import MembersTable from '../../Components/MemberTable/MembersTable';
import ProjectCardSkeleton from '../../Components/ProjectCardSkeleton/ProjectCardSkeleton';

const TaskList = () => {

  const [opened, setOpened] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [allMembers, setAllMembers] = useState([])
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState(null);
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("")
  const [dueDate, setDueDate] = useState("");
  const {projectId} = useParams();
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const token = localStorage.getItem("token");
  const [members, setMembers] = useState([]);
  const [memberModalOpen, setMemberModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [userFound, setUserFound] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [openCommitModal, setOpenCommitModal] = useState(false)
  const [loadingForSearch, setLoadingForSearch] = useState(false)

const handleSearch = async () => {
    if (!email) return;

    try {
      setLoadingForSearch(true);
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URI}/auth/find-user/${email}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data) {
        setUserFound(true);
      } else {
        setUserFound(false);
      }
    } catch(err) {
      setUserFound(false);
    } finally {
      setLoadingForSearch(false);
    }
  };

  const handleAddMember = async () => {
    try {
      setLoading(true);

      await axios.post(
        `${import.meta.env.VITE_BACKEND_URI}/projects/add-member/${projectId}`,
        { email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEmail("");
      setUserFound(null);
      setOpened(false);
      setRefresh((prev) => !prev);
      toast.success("Member added successfully"); 
    } catch (err) {
      console.log(err.response?.data ||"Error cating problem");
    } finally {
      setLoading(false);
    }
  };

  const fetchMembers = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URI}/projects/all-project-members/${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const formatted = res.data.members.map((user) => ({
        value: user._id,
        label: user.name,
      }));

      setMembers(formatted);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (opened) {
      fetchMembers();
    }
  }, [opened]);


  const handleSubmit = async() => {
    const payload = {
      title,
      description,
      projectId,
      assignedTo,
      priority,
      status,
      dueDate,
    };

    try{
      setLoading(true)
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URI}/tasks/create`, payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
    setLoading(false)
    // reset
    setTitle("");
    setDescription("");
    setAssignedTo(null);
    setStatus("todo");
    setDueDate("");
    setOpened(false);
    setRefresh((prev) => !prev);
    }catch(err){
      toast.error(err.response?.data || "Error catcing problem")
    }finally{
      setLoading(false)
    }
  };
   const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URI}/tasks/${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setLoading(false)
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }finally{
      setLoading(false)
    }
  };

  const getProjectMembers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URI}/projects/all-project-members/${projectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setLoading(false)
      setAllMembers(res.data);
    } catch (err) {
      console.error(err);
    }finally{
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchTask();
    getProjectMembers();
  }, [refresh]);


  return (
    <div className={styles.taskPage}>
      <div className={styles.header}>
        <h2>Tasks and Members</h2>
      </div>
      <div className={styles.addTaskHeader}>
         <h2>Task</h2>
         <button onClick={() => setOpened(true)}>+ Add Task</button>

<Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Create Task"
        centered
      >
        <TextInput
          label="Task Title"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <Textarea
          mt="md"
          label="Description"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        
        
        <Select
          mt="md"
          label="Assign To"
          placeholder="Select member"
          data={members}
          value={assignedTo}
          onChange={setAssignedTo}
          searchable
          nothingFoundMessage="No members found"
        />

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

        <Select
          mt="md"
          label="Priority"
          data={[
            { value: "normal", label: "Normal" },
            { value: "medium", label: "Medium" },
            { value: "high", label: "High" },
          ]}
          value={priority}
          onChange={setPriority}
        />

        <TextInput
          mt="md"
          type="date"
          label="Due Date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <Group mt="lg">
          <Button fullWidth onClick={handleSubmit}>
            {loading?<Loader></Loader>:"Create Task"}
          </Button>
        </Group>
      </Modal>


      </div>
      
       <div className={styles.taskList}>
        {loading?<>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        <ProjectCardSkeleton></ProjectCardSkeleton>
        </>:
        tasks && tasks.length>0?tasks.map((task,index)=>(
            <TaskCard key={index}  task={task} openCommitModalChild={()=>setOpenCommitModal(true)} closeCommitModal={()=>setOpenCommitModal(false)} setSelectedTask={setSelectedTask}role="Admin"></TaskCard>
          )):<Text c="red">No task assigned yet</Text>
        }
<Modal
      opened={openCommitModal}
      onClose={()=>setOpenCommitModal(false)}
      title="Commit History"
      size="lg"
      centered
    >
      <Table striped highlightOnHover withTableBorder withColumnBorders>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>#</Table.Th>
            <Table.Th>Message</Table.Th>
            <Table.Th>Committed By</Table.Th>
            <Table.Th>Date</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {selectedTask?.length > 0 ? (
            selectedTask.map((commit, index) => (
              <Table.Tr key={commit._id || index}>
                <Table.Td>{index + 1}</Table.Td>

                <Table.Td>
                  <Text size="sm">{commit.message}</Text>
                </Table.Td>

                <Table.Td>
                  {commit.committedBy?.name ? (
                    <Badge variant="light">
                      {commit.committedBy.name}
                    </Badge>
                  ) : (
                    <Text size="sm">{commit.committedBy}</Text>
                  )}
                </Table.Td>

                <Table.Td>
                  <Text size="sm">
                    {new Date(commit.createdAt).toLocaleString()}
                  </Text>
                </Table.Td>
              </Table.Tr>
            ))
          ) : (
            <Table.Tr>
              <Table.Td colSpan={4}>
                <Text align="center">No commits found</Text>
              </Table.Td>
            </Table.Tr>
          )}
        </Table.Tbody>
      </Table>
    </Modal>



       </div>
       <div className={styles.addMemberHeader}>
          <h2>Members</h2>
          <button onClick={()=>setMemberModalOpen(true)}>+ Add Member</button>

<Modal
        opened={memberModalOpen}
        onClose={() => setMemberModalOpen(false)}
        title="Add Member"
        centered
      >
        <TextInput
          label="Enter Email"
          placeholder="user@gmail.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setUserFound(null); 
          }}
        />

        <Group mt="md">
          <Button onClick={handleSearch} disabled={!email}>
            {loadingForSearch ? <Loader size="sm" /> : "Search"}
          </Button>
        </Group>
        {userFound === true && (
          <Text mt="md" c="green">
            User found ✔
          </Text>
        )}

        {userFound === false && (
          <Text mt="md" c="red">
            User not found ❌
          </Text>
        )}
        <Button
          fullWidth
          mt="lg"
          onClick={handleAddMember}
          disabled={!userFound || loading}
        >
          Add Member
        </Button>
      </Modal>
       </div>
       <div className={styles.membersList}>
           <MembersTable data={allMembers}></MembersTable>
       </div>
    </div>
  )
}

export default TaskList