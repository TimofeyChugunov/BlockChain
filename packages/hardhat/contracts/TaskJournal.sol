// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Журнал выполнения задач
contract TaskJournal {
    struct Task {
        string title;
        address author;
        bool completed;
    }

    Task[] private tasks;

    event TaskCompleted(uint256 indexed taskId, address indexed author);

    function addTask(string calldata title) external {
        require(bytes(title).length > 0 && bytes(title).length <= 120, "Invalid title length");
        tasks.push(Task({title: title, author: msg.sender, completed: false}));
    }

    function completeTask(uint256 taskId) external {
        require(taskId < tasks.length, "Task not found");
        Task storage task = tasks[taskId];
        require(msg.sender == task.author, "Only author");
        require(!task.completed, "Already completed");
        task.completed = true;
        emit TaskCompleted(taskId, msg.sender);
    }

    function getTask(uint256 taskId) external view returns (string memory title, address author, bool completed) {
        require(taskId < tasks.length, "Task not found");
        Task storage task = tasks[taskId];
        return (task.title, task.author, task.completed);
    }

    function taskCount() external view returns (uint256) {
        return tasks.length;
    }
}
