import { useEffect, useState } from "react"
import axios from "axios"

function Audit() {

  const [logs, setLogs] = useState([])

  useEffect(() => {
    fetchLogs()
  }, [])

  const fetchLogs = async () => {

    const res = await axios.get(
      "http://127.0.0.1:8000/audit"
    )

    setLogs(res.data)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-8">
        Audit & Compliance Logs
      </h1>

      <div className="space-y-4">

        {logs.map((log) => (

          <div
            key={log.id}
            className="bg-white p-6 rounded-2xl shadow"
          >

            <h2 className="text-2xl font-semibold">
              {log.action}
            </h2>

            <p className="mt-2">
              User: {log.user}
            </p>

            <p>
              Time: {log.timestamp}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Audit