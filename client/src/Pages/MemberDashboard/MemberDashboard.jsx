import { NavLink, Outlet, useNavigate} from "react-router-dom";
import { Container, Group, Paper, Title } from "@mantine/core";
import styles from './MemberDashboard.module.css'

const MemberDashboard = () => {
 const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token"); 
  navigate("/");
};

  const links = [
    { label: "All Tasks", path: "" },
    { label: "Overdue", path: "overdue" },
    { label: "Completed", path: "completed" },
  ];

  return (
    <>
      {/* 🔝 Navbar */}
      <Paper
        shadow="sm"
        p="md"
        withBorder
        style={{ position: "sticky", top: 0, zIndex: 10 }}
      >
        <Group justify="space-between" p="0 10">
          <Title order={4}>Member Dashboard</Title>

          <Group>
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === ''}
                 className={({ isActive }) =>
                      `${styles.link} ${isActive ? styles.active : ''}`
                    }
              >
                {link.label}
              </NavLink>
            ))}
            <button className={styles.logOut} onClick={handleLogout}>Logout</button>
          </Group>
        </Group>
      </Paper>

      {/* 🔽 Content */}
      <Container size="lg" mt="lg">
        <Outlet />
      </Container>
    </>
  );
};

export default MemberDashboard;