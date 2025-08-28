import {fetchTasks} from './tasksSlice'
import { useEffect } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'

function App() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.list);
  const status = useSelector((state) => state.tasks.status)
  
  useEffect(()=>{
    dispatch(fetchTasks());
  }, [dispatch]);

  if(status === 'loading'){
    return <div>Загрузка...</div>
  }

  if(status === 'failed'){
    return <div>Ошибка !!!</div>  
  }


  return (
    <div>
      <h1>Список задач</h1>
      <ul>{tasks.map((task)=>(
        <li key={task.id}>{task.title} -{task.completed ? "Выполнено" : "Не выполнено"}</li>
      ))}
      </ul>
    </div>
  )
}

export default App
