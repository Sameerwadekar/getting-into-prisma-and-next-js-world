import { prisma } from "./prisma/lib/prisma"

async function main() {
  const user = await prisma.product.create({
    data: {
      name : "ice-cream",
      price : 120
    }
  });
  console.log("Created user:", user);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });