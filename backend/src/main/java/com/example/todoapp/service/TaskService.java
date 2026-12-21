
package com.example.todoapp.service;

import com.example.todoapp.entity.Task;
import com.example.todoapp.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import com.example.todoapp.exception.TaskNotFoundException;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    // Repositoryを利用できるようにする
    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    // タスク一覧取得
    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    // ユーザー別タスク一覧取得
    public List<Task> getTasksByUserId(Long userId) {
        return taskRepository.findByUserId(userId);
    }

    // タスク詳細取得
    public Optional<Task> getTaskById(Long taskId) {
        return taskRepository.findById(taskId);
    }

    // タスク登録
    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    // タスク編集
    public Task updateTask(Long taskId, Task updatedTask) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() ->
                        new TaskNotFoundException("タスクが見つかりません"));

        task.setTaskName(updatedTask.getTaskName());
        task.setUserId(updatedTask.getUserId());
        task.setDueDate(updatedTask.getDueDate());
        task.setDescription(updatedTask.getDescription());
        task.setStatus(updatedTask.getStatus());

        return taskRepository.save(task);
    }

    // タスク削除
    public void deleteTask(Long taskId) {

        if (!taskRepository.existsById(taskId)) {
            throw new TaskNotFoundException("タスクが見つかりません");
        }

        taskRepository.deleteById(taskId);
    }
}
