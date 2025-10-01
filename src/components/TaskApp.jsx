import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteTask, toggleCompleted, addTask } from '../redux/slice.js'
import css from './Task.module.css'

const TaskApp = () => {
    const [text, setText] = useState('');
    const tasks = useSelector((state) => state.tasks.items);
    const dispatch = useDispatch();
    const handleAdd = () => {
        if (text.trim()) {
            dispatch(addTask(text));
            setText('');
        }
    }
    return (
        <div className={css.task}>
            <input value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAdd() }}
            />
            <button onClick={handleAdd}>Add Task</button>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <input type='checkbox'
                            checked={task.completed}
                            onChange={() => dispatch(toggleCompleted(task.id))}
                        />
                        <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</span>
                        <button className={css.button} onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TaskApp;
