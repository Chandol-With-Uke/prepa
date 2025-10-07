import type { Todo } from "@/types/global";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

export const DetailsPage = () => {
  const { id } = useParams();
  console.log(id);
  const { data } = useQuery({
    queryKey: ["todo"],
    queryFn: async () => {
      const res = await fetch(`http://localhost:8000/api/todos/${id}`);
      if (!res.ok)
        throw new Error("Erreur lors de la recuperation du todo");
      const data: Todo = await res.json();
      console.log(data);
      return data;
    },
  });

  return (
    <div>
      <h1>{data?.title}</h1>
      <p>{data?.completed ? "✅" : "❌"}</p>
      {data?.created_at ? (
        <div>
          <p>{new Date(data?.created_at).toLocaleDateString()}</p>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
};
