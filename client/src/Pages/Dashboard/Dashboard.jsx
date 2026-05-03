import { Outlet } from "react-router-dom"
import { SideBar } from "../../Components/SideBar/SideBar"
import { Burger } from '@mantine/core'
import styles from './Dashboard.module.css'
import { useState } from "react"

const Dashboard = () => {
   const [opened, setOpened] = useState(false) 
  return (
    <>
    <div className={styles.mobileNavbar}>
        <Burger opened={opened} onClick={() => setOpened(!opened)} />
        <span className={styles.title}>Admin Panel</span>
      </div>
    <div className={styles.dashboard}>

      <div className={`${styles.sidebar} ${opened ? styles.open : ''}`}>
           <SideBar 
           closeSidebar={() => setOpened(false)} 
            ></SideBar>
      </div>
      {opened && <div className={styles.overlay} onClick={() => setOpened(false)} />}

        <div className={styles.mainPage}>
            <Outlet></Outlet>
        </div>
    </div>
    </>
  )
}

export default Dashboard