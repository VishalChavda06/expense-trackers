import AddCategory from './Pages/AddCategory'
import Dashboard from './Pages/Dashboard'
import LoginPage from './Pages/LoginPage'
import ViewTable from './Pages/ViewTable'
import { Routes, Route } from 'react-router-dom'
import UserList from './Pages/UserList'

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/add-category" element={<AddCategory />} />
        <Route path="/view-expenses" element={<ViewTable />} />
        <Route path="/user-list" element={<UserList />} />
      </Routes>
    </>
  )
}

export default App
