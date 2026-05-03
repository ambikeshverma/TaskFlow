import {
  IconFingerprint,
  IconKey,
  IconLogout,
  IconReceipt2,
  IconSwitchHorizontal,
} from '@tabler/icons-react';
import { Code, Group } from '@mantine/core';
import classes from './SideBar.module.css';
import { NavLink, useNavigate } from 'react-router-dom';

const data = [
  { link: '', label: 'Projects', icon: IconReceipt2 },
  { link: 'status', label: 'Status', icon: IconFingerprint },
  { link: 'overDue', label: 'Expired Project', icon: IconKey },
];

export function SideBar() {
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token"); 
  navigate("/");
};
  const links = data.map((item) => (
    <NavLink
    to={item.link}
    key={item.label}
    end={item.link === ''}
    className={({ isActive }) =>
      `${classes.link} ${isActive ? classes.active : ''}`
    }
  >
      <item.icon className={classes.linkIcon} stroke={1.5} />
      <span>{item.label}</span>
    </NavLink>
  ));

  return (
    <nav className={classes.navbar}>
      <div className={classes.navbarMain}>
        <Group className={classes.header} justify="space-between">
          <Code fw={700}>Task Flow </Code>
        </Group>
        {links}
      </div>

      <div className={classes.footer}>
        <div className={classes.link} onClick={handleLogout}>
          <IconSwitchHorizontal className={classes.linkIcon} stroke={1.5} />
          <span>Change account</span>
        </div>

        <div  className={classes.link} onClick={handleLogout}>
          <IconLogout className={classes.linkIcon} stroke={1.5} />
          <span>Logout</span>
        </div>
      </div>
    </nav>
  );
}