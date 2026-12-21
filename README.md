# Todoアプリ

日々のタスクを登録・管理し、作業の進捗を整理できるTodo管理アプリです。

## 1. アプリケーション概要

タスクの登録・確認・編集・削除を行うことができるTodo管理アプリケーションです。

タスクの期限や進捗状況を管理し、日々の作業を整理することを目的として開発しました。

## 画面イメージ

![Todoアプリの画面](docs/todo-app.png)

## 2. 開発目的

Webアプリケーション開発の学習を目的として、フロントエンド、バックエンド、データベースを連携させたアプリケーションを制作したいと考え、開発しました。

タスク期限や進捗状況を一元管理することで、日々の作業を整理しやすくすることを目的としています。

## 3. 使用技術

| 分類 | 技術 |
|---|---|
| フロントエンド | React |
| 開発環境 | Vite |
| バックエンド | Java / Spring Boot |
| データベース | SQLite |
| バージョン管理 | Git / GitHub |

## 4. 実装機能

- タスク一覧表示
- タスク登録
- タスク詳細表示
- タスク編集
- タスク削除
- タスクの期限管理
- タスクのステータス管理

## 5. データベース設計

### ER図

```mermaid
erDiagram
    users ||--o{ tasks : "has"

    users {
        INTEGER id PK
        TEXT login_id UK
        TEXT password
        TEXT created_at
        TEXT updated_at
    }

    tasks {
        INTEGER task_id PK
        INTEGER user_id FK
        TEXT task_name
        TEXT due_date
        TEXT description
        TEXT status
        TEXT created_at
        TEXT updated_at
    }
```

## 6. ディレクトリ構成

```text
todo_app/
├── backend/    # Spring Boot
├── frontend/   # React
└── README.md
```

## 7. 起動方法

### 必要な環境
- Java
- Node.js
- SQLite

### データベースの準備

1. SQLiteをインストールする
2. プロジェクト直下の `database/schema.sql` を実行する
3. データベースを作成し、テーブルを準備する

※データベースの接続先は、バックエンドのローカル設定ファイルで指定してください。

### バックエンドの起動

1. `backend` フォルダを開く
2. IntelliJ IDEAでプロジェクトを開く
3. `TodoappApplication.java` を実行する

Spring Bootが起動したら、バックエンドの準備は完了です。

### フロントエンドの起動

1. `frontend` フォルダを開く
2. 以下のコマンドを実行する

```bash
npm install
npm run dev
```

3. ブラウザで `http://localhost:5173/` にアクセスする
