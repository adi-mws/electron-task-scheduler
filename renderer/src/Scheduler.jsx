import { useState, useEffect } from "react";
import { Button, TextField, Typography, List, ListItem, Divider } from "@mui/material";

export default function Scheduler() {
  const [task, setTask] = useState("");
  const [time, setTime] = useState("");
  const [logs, setLogs] = useState([]);

  const loadTasks = async () => {
    const all = await window.api.getTasks();
    setLogs(all.map(t => `${t.status === "done" ? "Executed" : "Scheduled"}: ${t.task} at ${new Date(t.runAt).toLocaleString()}`));
  };

  const addTask = async () => {
    if (task && time) {
      await window.api.scheduleTask(task, time);
      await loadTasks();
      setTask("");
      setTime("");
    }
  };

  useEffect(() => {
    loadTasks();

    window.api.onTaskExecuted((data) => {
      setLogs(prev => [...prev, `Executed: ${data.task} at ${new Date(data.runAt).toLocaleString()}`]);
    });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h5">Task Scheduler</Typography>

      <TextField
        label="Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        type="datetime-local"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        fullWidth
        margin="normal"
      />

      <Button variant="contained" onClick={addTask} style={{ marginTop: 10 }}>
        Schedule Task
      </Button>

      <Divider style={{ margin: "20px 0" }} />

      <Typography variant="h6">Logs</Typography>
      <List>
        {logs.map((log, i) => (
          <ListItem key={i}>{log}</ListItem>
        ))}
      </List>
    </div>
  );
}
