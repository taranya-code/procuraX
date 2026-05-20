import { useEffect, useState } from "react";
import axios from "axios";

export default function AuditDashboard() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/audit")
      .then((res) => {
        setLogs(res.data);
      });
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Audit Logs
      </h1>

      {logs.map((log, index) => (
        <div
          key={index}
          className="bg-white shadow p-4 rounded mb-4"
        >
          <p><strong>User:</strong> {log.user}</p>
          <p><strong>Action:</strong> {log.action}</p>
        </div>
      ))}
    </div>
  );
}