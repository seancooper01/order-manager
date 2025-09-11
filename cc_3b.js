// Coding Challenge 3b

// Step 2 
let inventory = [
   {name: "Radar Detector", sku: "RD1200", price: 39.99, stock: 100},
    {name: "Dashcam", sku: "DC1200", price: 49.99, stock: 100 },
    {name: "Windshield Shade", sku: "WS1200", price: 29.99, stock: 100},
    {name: "Car Vacuum", sku: "CV1200", price: 10.99, stock: 100}, 
]; 

//Summary of Products 
//console.log(` SKU: ${inventory[0].sku} | Name: ${inventory[0].name} | Price: ${inventory[0].price}
inventory.forEach(obj => console.log(`${obj.sku}\t|\t${obj.name}\t|\t${obj.price}\t|\t${obj.stock}\t`)); 
    
    
    
    

// Step 3
// Add Product
inventory.push({name: "Tracker", sku: "TR1200", price: 99.99, stock: 100}); //added a product
// Remove product and log it 
let removedItem = inventory.pop(); 
console.log("Item Removed:", removedItem.name, "|" ,removedItem.sku); //console log the item removed
// Update the price
inventory[0].price = 45.99; 
console.log("Updated Price for Radar Detector:" ,inventory[0].price); //updated price displayed in console
// Update the stock number 
inventory[0].stock = 49; 
console.log('Updated stock number for Radar Detector:' ,inventory[0].stock); // updated stock displayed

// Step 4 
let orders = [ 
    {
        orderID: "001", 
        items:
            {sku: inventory[0].sku},
            {QTY: 3}
    }   
        ]






