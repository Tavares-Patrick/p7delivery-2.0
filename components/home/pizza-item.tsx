"use client"

import Image from "next/image"
import type { Pizza } from "./pizza-list"
import { Button } from "../ui/button"

type Props = {
    data: Pizza;
}

const formatPrice = (value: string) =>
    Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })

// "Calabresa, cebola, mussarela" -> "Calabresa · cebola · mussarela"
const formatIngredients = (value: string | null) =>
    value
        ? value
              .split(",")
              .map((ingredient) => ingredient.trim())
              .filter(Boolean)
              .join(" · ")
        : ""

export const PizzaItem = ({ data }: Props) => {

    const handleAddToCart = () => {

    }

    const ingredients = formatIngredients(data.ingredients)

    return (
        <div className="flex flex-col text-sm bg-secondary p-4 rounded-md">
            {data.image && (
                <Image
                    src={data.image}
                    alt={data.name}
                    width={200}
                    height={200}
                    className="w-full mb-3 rounded-md object-cover"
                />
            )}
            <div className="text-base font-semibold">{data.name}</div>
            <div className="mt-1 text-lg font-bold text-primary">
                {formatPrice(data.price)}
            </div>
            {ingredients && (
                <div className="mt-2 mb-4 text-muted-foreground">
                    {ingredients}
                </div>
            )}
            <div className="mt-auto">
                <Button onClick={handleAddToCart}>Adicionar ao Carrinho</Button>
            </div>
        </div>
    )
}
