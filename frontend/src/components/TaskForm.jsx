
import React from 'react'

function TaskForm({
                      editingTask,
                      taskName,
                      setTaskName,
                      description,
                      setDescription,
                      dueDate,
                      setDueDate,
                      status,
                      setStatus,
                      handleUpdate,
                      handleSubmit,
                      setEditingTask
                  }) {

    // フォーム送信前の入力チェック
    const handleFormSubmit = (event) => {
        event.preventDefault()

        // 前後の空白を取り除く
        const trimmedTaskName = taskName.trim()

        // 空白だけの場合はエラー
        if (!trimmedTaskName) {
            alert('タスク名を入力してください')
            return
        }

        // 整えたタスク名を反映
        setTaskName(trimmedTaskName)

        // 登録または更新処理を実行
        if (editingTask) {
            handleUpdate(event)
        } else {
            handleSubmit(event)
        }
    }

    return (
        <form onSubmit={handleFormSubmit}>
            <label>
                タスク名
                <input
                    type="text"
                    value={taskName}
                    onChange={(event) => setTaskName(event.target.value)}
                    required
                />
            </label>

            <label>
                説明
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
            </label>

            <label>
                期限
                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    required
                />
            </label>

            <label>
                ステータス
                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                >
                    <option value="TODO">未着手</option>
                    <option value="IN_PROGRESS">進行中</option>
                    <option value="DONE">完了</option>
                </select>
            </label>

            <button type="submit">
                {editingTask ? 'タスクを更新' : 'タスクを登録'}
            </button>

            {editingTask && (
                <button
                    type="button"
                    onClick={() => {
                        setEditingTask(null)
                        setTaskName('')
                        setDescription('')
                        setDueDate('')
                        setStatus('TODO')
                    }}
                >
                    キャンセル
                </button>
            )}
        </form>
    )
}

export default TaskForm
