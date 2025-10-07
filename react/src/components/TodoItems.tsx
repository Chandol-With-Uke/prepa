import { cn } from "@/lib/utils";
import type { Todo } from "@/types/global";
import { useNavigate } from "react-router-dom";

const TodoItems = ({ todo }: { todo: Todo }) => {
  const { id, completed, title, created_at } = todo;
  const navigate = useNavigate();
  const handleClick = () => {
     navigate(`/details/${id}`)
  };
  return (
    <div
      className="bg-gray-300 p-5 rounded-lg flex gap-3 flex-col"
      onClick={handleClick}
    >
      <div className="justify-between flex w-full items-center">
        <div>
          <h1 className="text-xl font-bold">{title}</h1>
        </div>{" "}
        <div className="flex items-center justify-center gap-3">
          <div
            className={cn(
              `${completed ? "bg-gray-400" : "bg-primary"} w-2 h-2 rounded-full`,
            )}
          />
          <p>{completed ? "Completed" : "Pending"}</p>
        </div>
      </div>
      <div>
        <p>{new Date(created_at).toLocaleDateString()}</p>
      </div>
    </div>
  );
};
export default TodoItems;
