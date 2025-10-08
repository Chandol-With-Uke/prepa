import TodoItems from "@/components/TodoItems";
import { Button } from "@/components/ui/button";
import type { Todo } from "@/types/global";
import { useQuery } from "@tanstack/react-query";
import { Sun } from "lucide-react";

export const Homepage = () => {
  const { data } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await fetch("http://localhost:8000/api/todos/");
      if (!res.ok) throw new Error("Erreur lors du chargement des todos");
      const data = await res.json();
      return data as Todo[];
    },
  });

  return (
    <main className="bg-background ">
      <div className="flex p-6 ">
        <div className=" items-center  w-full  p-3 justify-between flex">
          <h1 className="text-2xl italic font-bold flex ">Todas app </h1>
          <div>
            <Button className=" rounded-full p-3 h-full ">
              <Sun />
            </Button>
          </div>
        </div>
      </div>
      <div className=" items-center p-4 justify-center gap-5 grid grid-cols-4">
        {data?.map((todo) => (
          <TodoItems key={todo.id} todo={todo} />
        ))}
      </div>
    </main>
  );
};
