import {
  getAllCars,
  getCarById,
  addCar,
  removeCar,
} from "./services/carService.js";

// Afficher toutes les voitures
console.log("Toutes les voitures :");
console.log(getAllCars());

// Ajouter une nouvelle voiture
addCar({
  brand: "Audi",
  model: "A4",
  year: 2023,
  price: 450000,
  color: "Gris",
  mileage: 500,
});
console.log("\nAprès ajout :");
console.log(getAllCars());

// Supprimer une voiture
removeCar(2); // supprime la BMW X5
console.log("\nAprès suppression :");
console.log(getAllCars());

// Afficher une voiture spécifique
console.log("\nVoiture #1 :");
console.log(getCarById(1));
