"use client"

import { Product } from "@/generated/prisma";
import { Button } from "../ui/button"
type Props = {
    data: Product;
}

export const PizzaItem = ({ data }: Props) => {

    const handleAddToCart = () => {
        
    }

    return (
        <div className="text-sm bg-secondary p-4 rounded-md">
            <Image
                src={data.image}
                alt={data.name}
                width={200}
                height={200}
                className="w-full mb-3"
            />
            <div>{data.name}</div>
            <div>{data.price.toString()}</div>
            <div>{data.ingredients}</div>
            <div>
                <Button onClick={handleAddToCart}>Adicionar ao Carrinho </Button>
            </div>

        </div>
    )
}        