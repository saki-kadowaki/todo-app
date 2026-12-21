
-- 外部キー制約を有効化
PRAGMA foreign_keys = ON;

-- ユーザーテーブル
CREATE TABLE users (
                       id INTEGER PRIMARY KEY AUTOINCREMENT,
                       login_id TEXT NOT NULL UNIQUE,
                       password TEXT NOT NULL,
                       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- タスクテーブル
CREATE TABLE tasks (
                       task_id INTEGER PRIMARY KEY AUTOINCREMENT,
                       user_id INTEGER NOT NULL,
                       task_name TEXT NOT NULL,
                       due_date TEXT NOT NULL,
                       description TEXT,
                       status TEXT NOT NULL DEFAULT 'TODO',
                       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                       FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
