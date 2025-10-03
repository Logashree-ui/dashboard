import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const dashboardPage = (req, res) => {
  res.render("dashboard");
};

export const addPage = (req, res) => {
  res.render("add");
};

export const addProduct = async (req, res) => {
  const { name, quantity, price } = req.body;
  await prisma.product.create({
    data: {
      name,
      quantity: parseInt(quantity),
      price: parseFloat(price),
      image: "/uploads/" + req.file.filename
    }
  });
  res.redirect("/view");
};

export const viewProducts = async (req, res) => {
  const products = await prisma.product.findMany();
  res.render("view", { products });
};

export const showProduct = async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(req.params.id) }
  });
  res.render("show", { product });
};

export const deleteProduct = async (req, res) => {
  await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
  res.redirect("/view");
};
