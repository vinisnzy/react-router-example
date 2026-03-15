// 2- Reaproveitamento de Estrutura
import { Outlet } from 'react-router-dom'

// 4- Navegando entre páginas
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <h1>React Router</h1>
      <Outlet />
      <p>footer</p>
    </>
  )
}

export default App
