import React from 'react'
import { Link } from 'react-router-dom'

interface IDataTask {
    id: number,
    title: string,
    description: string,
}

const tasks: IDataTask[] = [
    {
        id: 1,
        title: "Học React Router",
        description: "Làm quen với Dynamic Routers"
    },
    {
        id: 2,
        title: "Ôn lại Tailwind",
        description: "Thực hành tạo UI cơ bản bằng Tailwind CSS"
    },
    {
        id: 3,
        title: "Hoàn thành BTVN",
        description: "Đẩy code lên GitHub và nộp link"
    }
]
export default function TaskList() {
  return (
    <div>
      <h1>Danh sách công việc</h1>
      <div >
        {tasks.map((task) => (
          <div key={task.id}>
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <Link to={`/task/${task.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
