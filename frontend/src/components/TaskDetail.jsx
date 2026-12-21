
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getStatusLabel, getStatusClass } from '../utils/status'

function TaskDetail() {
    const { id } = useParams()
    const [task, setTask] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        // IDが変わったら状態をリセット
        setLoading(true)
        setError('')
        setTask(null)

        fetch(`http://localhost:8080/api/tasks/${id}`)
            .then((response) => {
                if (response.status === 404) {
                    throw new Error('指定されたタスクは見つかりませんでした')
                }

                if (!response.ok) {
                    throw new Error('タスクの取得に失敗しました')
                }

                return response.json()
            })
            .then((data) => {
                setTask(data)
            })
            .catch((error) => {
                if (error instanceof TypeError) {
                    setError('サーバーに接続できません。Spring Bootが起動しているか確認してください。')
                } else {
                    setError(error.message)
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return <p>読み込み中...</p>
    }

    if (error) {
        return (
            <main className="task-container">
                <h1>エラー</h1>
                <p className="error">{error}</p>
                <Link to="/">一覧に戻る</Link>
            </main>
        )
    }

    return (
        <main className="task-container">
            <h1>タスク詳細</h1>

            <h2>{task.taskName}</h2>
            <p>説明：{task.description}</p>
            <p>期限：{task.dueDate}</p>
            <p>
                状態：
                <span className={getStatusClass(task.status)}>
                    {getStatusLabel(task.status)}
                </span>
            </p>

            <Link to="/">一覧に戻る</Link>
        </main>
    )
}

export default TaskDetail
