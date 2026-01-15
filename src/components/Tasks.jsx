import { useNavigate } from 'react-router-dom';
import { ChevronRightIcon } from "lucide-react";
import { Trash } from "lucide-react";
import Button from "./Button";

const Tasks = (props) => {
    const navigate = useNavigate();

    function buttonDetails (task) {
        const query = new URLSearchParams()
        query.set("title", task.title)
        query.set("description", task.description)
        navigate(`/task?${query.toString()}`);
    }

    return (
        <ul className="space-y-4 p-6  bg-slate-200 rounded-md shadow "> 
            {props.tasks.map((task) => (
                <li key={task.id} className="flex gap-2">
                    <button 
                        onClick={() => props.onTaskClick(task.id)} 
                        className={`bg-slate-400 text-white text-left p-2 rounded-md w-full ${
                            task.isCompleted && "line-through"  
                            }`}>
                        {task.title}
                        
                        </button>

                    <Button 
                        onClick={() => buttonDetails(task)} 
                        className="bg-slate-400 p-2 rounded-md text-white">
                        <ChevronRightIcon />
                    </Button>
                    <button 
                    onClick={() => props.onDeleteTaskClick(task.id)}
                    className="bg-slate-400 p-2 rounded-md text-white">
                        <Trash />
                    </button>
                </li>
            ))}
        </ul>
    )
}

export default Tasks