class Product {
  constructor(id, name, price, quantity) {
    if (!id || !name || price == null || quantity == null) {
      throw new Error("Product must have ID, Name, Price, and Quantity.");
    }
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  updateQuantity(change) {
    const newQuantity = this.quantity + change;
    if (newQuantity < 0) {
      throw new Error("Quantity cannot be negative.");
    }
    this.quantity = newQuantity;
    return this.quantity;
  }
}

class Inventory {
  constructor() {
    this.products = new Map();
  }

  addProduct(product) {
    if (this.products.has(product.id)) {
      throw new Error(`Product with ID ${product.id} already exists.`);
    }
    this.products.set(product.id, product);
  }

  removeProduct(id) {
    if (!this.products.has(id)) {
      throw new Error(`Product with ID ${id} not found.`);
    }
    this.products.delete(id);
    return true;
  }

  getTotalInventoryValue() {
    let totalValue = 0;
    for (const product of this.products.values()) {
      totalValue += product.price * product.quantity;
    }
    return totalValue;
  }

  getLowStockItems(minQuantity) {
    const lowStock = [];
    for (const product of this.products.values()) {
      if (product.quantity < minQuantity) {
        lowStock.push(product);
      }
    }
    return lowStock;
  }

  getProductNames() {
    return Array.from(this.products.values(), (product) => product.name);
  }

  async fetchAllProductsAsync() {
    return new Promise((resolve) => {
      setTimeout(() => {
        const productList = Array.from(this.products.values());
        console.log("Async fetch complete.");
        resolve(productList);
      }, 1000);
    });
  }

  async processOrder(id, quantityToBuy) {
    const product = this.products.get(id);
    if (!product) {
      throw new Error("Order failed: Product not found.");
    }
    if (product.quantity < quantityToBuy) {
      throw new Error("Order failed: Insufficient stock.");
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
    product.updateQuantity(-quantityToBuy);
    return {
      productName: product.name,
      newQuantity: product.quantity,
      totalCost: product.price * quantityToBuy,
    };
  }
}

async function runInventoryDemo() {
  const manager = new Inventory();

  try {
    manager.addProduct(new Product(1, "Laptop", 1200.5, 10));
    manager.addProduct(new Product(2, "Monitor", 350.99, 5));
    manager.addProduct(new Product(3, "Keyboard", 75.0, 2));

    console.log(
      `\nInitial Inventory Value: $${manager
        .getTotalInventoryValue()
        .toFixed(2)}`
    );

    const allItems = await manager.fetchAllProductsAsync();
    console.log(`Product Names: ${allItems.map((p) => p.name).join(", ")}`);

    const orderResult = await manager.processOrder(1, 1);
    console.log(
      `\nOrder Success: Bought ${orderResult.productName}. Remaining: ${orderResult.newQuantity}`
    );

    const lowStock = manager.getLowStockItems(5);
    console.log(
      `\nLow Stock Alert (${lowStock.length} items): ${lowStock
        .map((p) => p.name)
        .join(", ")}`
    );
  } catch (error) {
    console.error(`\nOperation Failed: ${error.message}`);
  }
}

runInventoryDemo();
