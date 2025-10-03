import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const cartPage = async (req, res) => {
  const cartItems = await prisma.cart.findMany({ include: { product: true } });
  res.render("cart", { cartItems });
};

export const addToCart = async (req, res) => {
  const { productId, size } = req.body;
  await prisma.cart.create({
    data: { productId: parseInt(productId), size }
  });
  res.redirect("/cart");
};

export const deleteCartItem = async (req, res) => {
  await prisma.cart.delete({ where: { id: parseInt(req.params.id) } });
  res.redirect("/cart");
};
