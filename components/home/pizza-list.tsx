import type { Models } from "@/prisma/schema";
import { PizzaItem } from "./pizza-item";
// Formato que chega pela API: o JSON transforma preço e datas em texto
export type Pizza = Pick<
    Models.public_Product,
    "id" | "name" | "description" | "ingredients" | "imageUrl" | "active"
> & {
    price: string;
    image: string | null;
};

type Props = {
    pizzas: Pizza[];
};

export const PizzaList = ({ pizzas }: Props) => {
    return (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {pizzas.map((item: Pizza) => (
                    <PizzaItem 
                        key={item.id} 
                        data={item} 
                    />
                ))}
            </div>
    );
}
