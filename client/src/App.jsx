import '@mantine/core/styles.css';
import { ToastContainer} from 'react-toastify';
import { MantineProvider } from '@mantine/core';
import Dashboard from './Pages/Dashboard/Dashboard';
import Projects from './Pages/ProjectsList/Projects'
import { Route, Routes } from 'react-router-dom';
import LoginPage from './Pages/LoginPage/LoginPage';
import TaskList from './Pages/TaskList/TaskList'
import RegistrationPage from './Pages/RegistrationPage/RegistrationPage';
import MemberDashboard from './Pages/MemberDashboard/MemberDashboard';
import AllTasksList from './Pages/MembersAllTaskList/AllTaskList';
import OverDue from './Pages/OverdueList/OverDue';
import Completed from './Pages/CompletedList/Completed';
import ProjectStats from './Pages/Stats/ProjectStats';
import AdminOverDueList from './Pages/AdminOverDueList/AdminOverDueList';
import RoleProtectedRoutes from './Components/ProtectedRoutes/RoleProtectedRoutes'
import ProtectedRoutes from './Components/ProtectedRoutes/ProtectedRoutes';

const App = () => {
  return (
    <MantineProvider>
      <Routes>
        <Route path='/' element={<LoginPage></LoginPage>}></Route>
        <Route path='/register' element={<RegistrationPage></RegistrationPage>}></Route>
        <Route element={<RoleProtectedRoutes allowedRoles={["admin"]} />}>
        <Route path='/admin' element={<Dashboard></Dashboard>}>
            <Route index element={<Projects></Projects>}></Route>
            <Route path='status' element={<ProjectStats></ProjectStats>}></Route>
            <Route path='overDue' element={<AdminOverDueList></AdminOverDueList>}></Route>
            <Route path='task/:projectId' element={<TaskList></TaskList>} ></Route>
        </Route>
        </Route>
        <Route path='/member-panel' element={<ProtectedRoutes><MemberDashboard></MemberDashboard></ProtectedRoutes> }>
            <Route index element={<ProtectedRoutes> <AllTasksList></AllTasksList></ProtectedRoutes>}></Route>
            <Route path='overdue' element={<ProtectedRoutes><OverDue></OverDue></ProtectedRoutes>}></Route>
            <Route path='completed' element={<ProtectedRoutes><Completed></Completed></ProtectedRoutes>}></Route>
        </Route>
      </Routes>
      <ToastContainer/>
    </MantineProvider>
  )
}

export default App