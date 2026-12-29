import { db } from '@/lib/prisma';

export const getAllProducts = async () => {
  return db.orm.public.Product
    .orderBy((product) => product.id.asc())
    .all();
};