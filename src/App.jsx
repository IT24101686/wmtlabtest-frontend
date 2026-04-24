import AdminPage from './pages/Admin';
import HomePage from './pages/home';
import Itempage from './pages/item';
import { Routes, Route } from 'react-router-dom';
import './App.css'


function App() {
  
  return (

    <><Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/item" element={<Itempage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  


    

    </>
  )
}

export default App;