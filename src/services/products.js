const productType = {
    version: "digital",
    tax: "x1",
};

async function getFullName(codeId, productName){
    console.log("Product: " + codeId + " -- " + productName);
}

async function getProductLabel(productName){
    console.log("Product: " + productName);
}

module.exports = {
    getFullName,
    getProductLabel,
    productType
};