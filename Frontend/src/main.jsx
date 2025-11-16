import { createRoot } from 'react-dom/client';
import { createBrowserRouter, createRoutesFromChildren, Route, RouterProvider } from 'react-router-dom';
import Dashboard from './components/Dashboard.jsx';
import Login from './components/login.jsx';
import Layout from './components/Layout.jsx';
import PerformancePage from './components/PerformancePage.jsx';
import RequestDocument from './components/RequestDocument.jsx';
import ChangePasswordForm from './components/changePassword.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import App from './components/App.jsx';
import AdminDashboard from './components/adminDashBoard.jsx';
import StudentDetail from './components/student.jsx';
import AdminStudentDetails from './components/adminStudentDetails.jsx';
import StudentFeesStatus from './components/StudentFees.jsx';
// import AdminDashboard from './components/AdminDashboard.jsx'; //

const router = createBrowserRouter(
  createRoutesFromChildren(
    <>
      <Route path='/' element={<Layout />}>
        <Route path='' element={<Dashboard />} />
        <Route path='performancepage' element={<PerformancePage />} />
        <Route path='requestDoc' element={<RequestDocument />} />
        <Route path='fees' element={<StudentFeesStatus />} />

      </Route>
      <Route path='/login' element={<Login />} />
      <Route path='/changePassword' element={<ChangePasswordForm />} />
      <Route path='/admin' element={<AdminLayout />}>
        <Route path='' element={<AdminDashboard />} />
        <Route path='studentDetailAdmin' element={<AdminStudentDetails/>} />
        <Route path='upload' element={<App />} />
      </Route>
    </>
  )
);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
);
