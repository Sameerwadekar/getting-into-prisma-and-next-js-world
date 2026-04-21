const prisma = require("../../../prisma/lib/prisma")


function productRepositary() {
    return {
        async create(data) {
            return await prisma.product.create({
                data: data
            })
        }
    }
}

module.exports = productRepositary;