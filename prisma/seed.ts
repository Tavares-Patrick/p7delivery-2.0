import 'dotenv/config';
import { BigNumber } from '@prisma/orm-postgres/runtime';
import { db } from './db';

const pizzas = [
  {
    name: 'Calabresa com Cebola',
    price: '42.90',
    imageUrl: 'calabresa.jpg',
    ingredients: 'Calabresa, cebola, mussarela, molho de tomate',
  },
  {
    name: 'Margherita',
    price: '39.90',
    imageUrl: 'margherita.jpg',
    ingredients: 'Mussarela, tomate, manjericão, molho de tomate',
  },
  {
    name: 'Quatro Queijos',
    price: '47.50',
    imageUrl: 'quatro-queijos.jpg',
    ingredients: 'Mussarela, parmesão, gorgonzola, provolone, molho de tomate',
  },
  {
    name: 'Pepperoni',
    price: '44.90',
    imageUrl: 'pepperoni.jpg',
    ingredients: 'Pepperoni, mussarela, molho de tomate',
  },
  {
    name: 'Portuguesa',
    price: '45.00',
    imageUrl: 'portuguesa.jpg',
    ingredients: 'Presunto, ovo, cebola, azeitona, mussarela, molho de tomate',
  },
  {
    name: 'Vegetariana',
    price: '41.50',
    imageUrl: 'vegetariana.jpg',
    ingredients: 'Pimentão, cebola, tomate, champignon, milho, mussarela, molho de tomate',
  },
];

function validateDatabaseUrl(): void {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error(
      'DATABASE_URL não encontrada. Configure o PostgreSQL no arquivo .env.',
    );
  }

  if (
    databaseUrl.includes('user:password') ||
    (databaseUrl.includes('localhost:5432/p7delivery') && databaseUrl.includes('password'))
  ) {
    throw new Error(
      'DATABASE_URL ainda usa credenciais de exemplo. Substitua usuário, senha, host e nome do banco no arquivo .env.',
    );
  }
}

async function main(): Promise<void> {
  validateDatabaseUrl();

  for (const pizza of pizzas) {
    const existing = await db.orm.public.Product
      .where({ name: pizza.name })
      .first();

    const data = {
      name: pizza.name,
      description: pizza.ingredients,
      ingredients: pizza.ingredients,
      price: new BigNumber(pizza.price),
      imageUrl: pizza.imageUrl,
      active: true,
    };

    if (existing) {
      await db.orm.public.Product
        .where({ id: existing.id })
        .updateFirst(data);
    } else {
      await db.orm.public.Product.create(data);
    }
  }

  console.log(`Seed concluído: ${pizzas.length} pizzas processadas.`);
}

main()
  .catch((error: unknown) => {
    if (error instanceof Error) {
      console.error(`Erro ao executar seed: ${error.message}`);
    } else {
      console.error('Erro ao executar seed:', error);
    }
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.close();
  });