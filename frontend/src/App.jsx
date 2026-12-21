import { useEffect, useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import { Routes, Route } from 'react-router-dom'
import TaskDetail from './components/TaskDetail'

function getErrorMessage(error) {
    if (error instanceof TypeError) {
        return 'サーバーに接続できません。Spring Bootが起動しているか確認してください。'
    }

    return error.message || '予期しないエラーが発生しました。'
}

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

  // 登録フォームの入力内容
  const [taskName, setTaskName] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [status, setStatus] = useState('TODO')
  const [editingTask, setEditingTask] = useState(null)

  // タスク一覧を取得する
  const fetchTasks = () => {
    fetch('http://localhost:8080/api/tasks')
        .then((response) => {
          if (!response.ok) {
            throw new Error('データの取得に失敗しました')
          }
          return response.json()
        })
        .then((data) => {
          setTasks(data)
        })
        .catch((error) => {
          setError(getErrorMessage(error))
        })
        .finally(() => {
          setLoading(false)
        })
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  // タスクを登録する
  const handleSubmit = (event) => {
    event.preventDefault()

    const newTask = {
      userId: 1,
      taskName: taskName,
      description: description,
      dueDate: dueDate,
      status: status,
    }

    fetch('http://localhost:8080/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTask),
    })
        .then((response) => {
          if (!response.ok) {
            throw new Error('タスクの登録に失敗しました')
          }
          return response.json()
        })
        .then(() => {
          setTaskName('')
          setDescription('')
          setDueDate('')
          setStatus('TODO')
          setError('')
            setSuccess('タスクを登録しました')
          fetchTasks()
        })
        .catch((error) => {
          setError(getErrorMessage(error))
        })
  }

  const handleDelete = (taskId) => {
      if (!window.confirm('このタスクを削除しますか？')) {
          return
      }

      fetch(`http://localhost:8080/api/tasks/${taskId}`, {
          method: 'DELETE',
      })
          .then((response) => {
              if (!response.ok) {
                  throw new Error('タスクの削除に失敗しました')
              }
              setError('')
              setSuccess('タスクを削除しました')
              fetchTasks()
          })
          .catch((error) => {
              setError(getErrorMessage(error))
          })
  }


  // 編集するタスクを選択する
  const handleEdit = (task) => {
    setEditingTask(task)
    setTaskName(task.taskName)
    setDescription(task.description || '')
    setDueDate(task.dueDate)
    setStatus(task.status)
  }

  // タスクを更新する
  const handleUpdate = (event) => {
    event.preventDefault()

    const updatedTask = {
      userId: editingTask.userId,
      taskName: taskName,
      description: description,
      dueDate: dueDate,
      status: status,
    }

    fetch(`http://localhost:8080/api/tasks/${editingTask.taskId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedTask),
    })
        .then((response) => {
          if (!response.ok) {
            throw new Error('タスクの更新に失敗しました')
          }
          return response.json()
        })
        .then(() => {
          setEditingTask(null)
          setTaskName('')
          setDescription('')
          setDueDate('')
          setStatus('TODO')
          setError('')
            setSuccess('タスクを更新しました')
          fetchTasks()
        })
        .catch((error) => {
          setError(getErrorMessage(error))
        })
  }

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <main className="task-container">
                        <h1>My Tasks</h1>
                        <p className="subtitle">タスク管理アプリ</p>

                        <section className="form-section">
                            <h2>{editingTask ? 'タスクを編集' : '新しいタスクを登録'}</h2>

                            <TaskForm
                                editingTask={editingTask}
                                taskName={taskName}
                                setTaskName={setTaskName}
                                description={description}
                                setDescription={setDescription}
                                dueDate={dueDate}
                                setDueDate={setDueDate}
                                status={status}
                                setStatus={setStatus}
                                handleUpdate={handleUpdate}
                                handleSubmit={handleSubmit}
                                setEditingTask={setEditingTask}
                            />
                        </section>
                        {success && (
                            <p className="success">{success}</p>
                        )}

                        <TaskList
                            tasks={tasks}
                            loading={loading}
                            error={error}
                            handleDelete={handleDelete}
                            handleEdit={handleEdit}
                        />
                    </main>
                }
            />

            <Route
                path="/tasks/:id"
                element={<TaskDetail />}
            />
        </Routes>
    )
}

export default App