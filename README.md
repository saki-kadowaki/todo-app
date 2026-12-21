# Todoアプリ

日々のタスクを登録・管理し、作業の進捗を整理できるTodo管理アプリです。

## 1. アプリケーション概要

タスクの登録・確認・編集・削除を行うことができるTodo管理アプリケーションです。

タスクの期限や進捗状況を管理し、日々の作業を整理することを目的として開発しました。

## 画面イメージ

## アプリ画面
![画面](docs/todo-app.png)

### タスク詳細画面
![タスク詳細画面](docs/todo-app1.png)

### タスク編集画面
![タスク編集画面](docs/todo-app2.png)

### タスク削除画面
![タスク削除画面](docs/todo-app3.png)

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

※ usersテーブルは、今後のユーザー機能実装に向けた設計です。現時点ではタスク管理機能を実装しています。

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
2. プロジェクト直下の `database/schema.sql` を実行し、テーブルを作成する
3. 作成したデータベースファイルの保存先を確認する

### データベースの接続設定

バックエンドの以下の場所に `application-local.properties` を作成します。

`backend/src/main/resources/application-local.properties`

以下の内容を記載してください。

```properties
spring.datasource.url=jdbc:sqlite:C:/path/to/todo_app.db
spring.datasource.driver-class-name=org.sqlite.JDBC
```

※ `C:/path/to/todo_app.db` は、実際に作成したデータベースファイルの絶対パスに変更してください。

IntelliJ IDEAの実行設定で、Active profilesを `local` に設定してからSpring Bootを起動してください。

※ `application-local.properties` は各自の環境に合わせて作成するファイルです。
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

## 生成AIの利用について

開発中、生成AIを以下の用途で補助的に使用しました。

- プログラムのエラー調査
- コードの説明や実装方法の確認
- READMEの文章整理
- 開発手順の確認
