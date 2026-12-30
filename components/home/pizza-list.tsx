"use cliente"

import { Product } from "@/generated/prisma";

export const PizzaList = () => {

    type Props = {
        pizzas: Product[];
    }

    export const PizzaList = ({ pizzas }: Props) => {
        return (
            <div>
                Total: {pizzas.length}
            </div>
        );
}