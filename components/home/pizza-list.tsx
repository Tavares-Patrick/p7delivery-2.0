import type { Models } from "@/prisma/schema";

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
        <div>
            Total: {pizzas.length}
        </div>
    );
};
