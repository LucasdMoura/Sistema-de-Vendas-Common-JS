// const product = require('./services/products');
const {getFullName, productType} = require('./services/products');
const config = require('./services/config');
const database = require('./services/database');

async function main() {
    console.log("Carrinho de Compras:");
    // p.getFullName("609", "Notebook");
    // p.getFullName("610", "Iphone");
    // p.getFullName("611", "Monitor");
    // p.getProductLabel("Notebook");

    getFullName("609", "Notebook");
    console.log(productType.version);

    console.log(config.devArea.production);

    database.connectToDatabase("ProdutosDB");
    database.disconnectDatabase();
}

main();