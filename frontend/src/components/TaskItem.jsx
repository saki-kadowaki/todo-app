import { Link } from 'react-router-dom'
import { getStatusLabel, getStatusClass } from '../utils/status'

function TaskItem({ task, handleDelete, handleEdit }) {
    return (
        <div className="task-card">
            <h3>{task.taskName}</h3>
            <p>{task.description}</p>
            <p>期限：{task.dueDate}</p>
            <p>状態：<span className={getStatusClass(task.status)}>
            {getStatusLabel(task.status)}
            </span>
            </p>
            <button onClick={() => handleDelete(task.taskId)}>
                削除
            </button>

            <button onClick={() => handleEdit(task)}>
                編集
            </button>
            <Link to={`/tasks/${task.taskId}`}>
                詳細を見る
            </Link>
        </div>
    )
}

export default TaskItem