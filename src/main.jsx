import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Todolistcomp from './assets/todolist'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Todolistcomp/>
  </StrictMode>,
)
