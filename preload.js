// preload.js

// keeps the functions that needs to be loaded for the further handle

// This will keep all the invoke functions (This will invoke an IPC handler) and then the 
// IPC handler will call itself on the triggers


// preload.js
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  scheduleTask: (task, runAt) =>
    ipcRenderer.invoke("schedule-task", { task, runAt }),

  onTaskExecuted: (callback) =>
    ipcRenderer.on("task-executed", (_, data) => callback(data)),

  getTasks: () => ipcRenderer.invoke("get-tasks"),
});