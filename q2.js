const devices = [
    {
        id: 1, 
        name: "iPhone 14", 
        brand: "Apple", 
        price: 999,               
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "20"
        }
    },
    {
        id: 2, 
        name: "Galaxy S21", 
        brand: "Samsung", 
        price: 799, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "22 "
        }
    },
    {
        id: 3, 
        name: "Pixel 7", 
        brand: "Google", 
        price: 599, 
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "24 "
        }
    },
    {
        id: 4, 
        name: "Surface Laptop 4", 
        brand: "Microsoft", 
        price: 1499, 
        inStock: 'yes', 
        features: {
            storage: "512GB", 
            batteryLife: "15" 
        }
    },
    {
        id: 5, 
        name: "MacBook Air", 
        brand: "Apple", 
        price: 999, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "18 "
        }
    }
];

//1. Print all device names.

let names=devices.map(d=>d.name)
console.log(names);

//2.Print all device names whose price is greater than $800

let price=devices.filter(d=>d.price>800)
console.log(price);

//3.print out of stock devices.

let stocks=devices.filter(d=>d.inStock==="No")
console.log(stocks);

//4.Find the device names with battery life greater than 20 hours

let batteryLife=devices.find(d=>d.features==batteryLife>20)
console.log(batteryLife);

//5.Calculate the total revenue generated when all the device are sold out








