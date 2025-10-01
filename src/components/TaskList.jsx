import React from 'react'
import css from './TaskList.module.css'
import Task from './TaskApp'
const TaskList = () => {
    return (
        <div className={css.listContainer}>
            <ul className={css.list}>
                <li className={css.listItem} key={TaskList.id}><Task /></li>
            </ul>
        </div>
    )
}

export default TaskList
