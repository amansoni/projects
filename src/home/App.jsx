import '../styles/globals.css'
import '../styles/components.css'
import './App.css'
import HomePage from '../pages/HomePage'
import { AICMHN, AAOS, AIDTN } from '../pages/ProjectDetailPage'

function App() {
  const pathName = window.location.pathname
  
  // Route to appropriate component based on URL
  if (pathName.includes('/projects/aicmhn')) {
    return <AICMHN />
  } else if (pathName.includes('/projects/aaos')) {
    return <AAOS />
  } else if (pathName.includes('/projects/aidtn')) {
    return <AIDTN />
  }
  
  return <HomePage />
}

export default App
