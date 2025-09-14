import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import tasks from './TaskList';

export default function TaskDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const task = tasks.find((t:any) => t.id === Number(id));

    if (!task) {
      return <p className="text-center mt-10">Không tìm thấy công việc</p>;
    }
  return (
    <div>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
      <button onClick={() => navigate(-1)}>Quay lại</button>
    </div>
  )
}
