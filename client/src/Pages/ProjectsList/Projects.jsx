import { useState } from "react";
import axios from "axios";
import {
  Modal,
  TextInput,
  Textarea,
  Button,
  Loader,
  Stack,
  Text,
} from "@mantine/core";

import ProjectCard from "../../Components/ProjectCard/ProjectCard";
import styles from "./Project.module.css";
import { toast } from "react-toastify";
import { useEffect } from "react";
import ProjectCardSkeleton from "../../Components/ProjectCardSkeleton/ProjectCardSkeleton";

const Projects = () => {
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const token = localStorage.getItem("token");
  const [projects, setProjects] = useState([]);
  const [refresh, setRefresh] = useState(false);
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
}, [refresh]);

  const handleCreateProject = async () => {
    if (!name) {
      toast.error("Project name is required");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${import.meta.env.VITE_BACKEND_URI}/projects/create`,
        { name, description, dueDate},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success("Project Add successfull");

      setName("");
      setDescription("");
      setOpened(false);
      setRefresh((prev) => !prev);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={styles.projectPage}>
        <Stack bg="lightBlue" p="md" justify="centre">
                <Text c="darkBlue" size="xl" fw={700}>Your Project</Text>
        </Stack>
        <div className={styles.projectsList}>

          {loading?<><ProjectCardSkeleton></ProjectCardSkeleton>
                    <ProjectCardSkeleton></ProjectCardSkeleton>
                    <ProjectCardSkeleton></ProjectCardSkeleton>
                    </>
          : projects?.length ? (
             projects.map((proj) => (
               <ProjectCard key={proj._id} project={proj} />
             ))
           ) : (
             <p>No project available</p>
           )}
        </div>

        <div className={styles.button}>
          <button onClick={() => setOpened(true)}>
            + Add Project
          </button>
        </div>
      </div>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Create Project"
        centered
      >
        <TextInput
          label="Project Name"
          placeholder="Enter project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <Textarea
          mt="md"
          label="Description"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

       <TextInput
          mt="md"
          type="date"
          label="Due Date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <Button
          fullWidth
          mt="lg"
          onClick={handleCreateProject}
          disabled={loading}
        >
          {loading ? <Loader size="sm" color="white" /> : "Create Project"}
        </Button>
      </Modal>
    </>
  );
};

export default Projects;