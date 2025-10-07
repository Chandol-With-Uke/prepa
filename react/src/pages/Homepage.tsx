import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Sun } from "lucide-react";

export const Homepage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await fetch("http://localhost:8000/api/todos/");
      if (!res.ok) throw new Error("Erreur lors du chargement des todos");
      const data = await res.json();
      return data;
    },
  });
  console.log(data);
  return (
    <main className="bg-background ">
      <div className="flex p-6 bg-red-500">
        <div className=" items-center bg-yellow-500 w-full  p-3 justify-between flex">
          <h1 className="text-2xl italic font-bold flex ">Todo app </h1>
          <div>
            <Button className="bg-blue-500 rounded-full p-3 h-full ">
              <Sun />
            </Button>
          </div>
        </div>
        <div></div>
      </div>
    </main>
  );
};
