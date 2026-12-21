import TaskItem from './TaskItem'

function TaskList({ tasks, loading, error, handleDelete, handleEdit }) {
    return (
        <section>
            <h2>タスク一覧</h2>

            {loading && <p>読み込み中...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && (
                <div className="task-list">
                    {tasks.map((task) => (
                        <TaskItem
                            key={task.taskId}
                            task={task}
                            handleDelete={handleDelete}
                            handleEdit={handleEdit}
                        />
                    ))}
                </div>
            )}
        </section>
    )
}

export default TaskList