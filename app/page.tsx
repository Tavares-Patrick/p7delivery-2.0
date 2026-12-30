import { Suspense } from "react";
import { connection } from "next/server";
import { PizzaList, type Pizza } from "@/components/home/pizza-list";
import { Header } from "@/components/layout/header";
import { api } from "@/lib/axios";

async function Pizzas() {
  // Só busca quando há uma requisição (no build o servidor da API não está no ar)
  await connection();

  const { data: pizzas } = await api.get<Pizza[]>("/pizzas");

  return <PizzaList pizzas={pizzas} />;
}

export default function Page() {
  return (
    <div>
      <Header />
      <main className="container mx-auto mb-10">
        <Suspense fallback={<p>Carregando pizzas...</p>}>
          <Pizzas />
        </Suspense>
      </main>
    </div>
  );
}
