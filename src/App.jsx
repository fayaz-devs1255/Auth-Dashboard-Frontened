import { Routes , Route} from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
  


const App = () => {
    
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path='/dashboard' element={
        <ProtectedRoute> 
          <Dashboard/>
         </ProtectedRoute> 
        }/>
    </Routes>
    </>
  )
}

export default App
