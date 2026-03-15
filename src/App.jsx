// 2- Reaproveitamento de Estrutura
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <>
      <p>navbar</p>
      <h1>React Router</h1>
      <Outlet />
      <p>footer</p>
    </>
  )
}

export default App
