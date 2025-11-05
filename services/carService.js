import { CARS } from "../data/cars.js";

export function getAllCars() {
  return CARS;
}

export function getCarById(id) {
  return CARS.find(car => car.id === id);
}

export function addCar(car) {
  const newId = CARS.length ? Math.max(...CARS.map(c => c.id)) + 1 : 1;
  CARS.push({ id: newId, ...car });
}

export function removeCar(id) {
  const index = CARS.findIndex(car => car.id === id);
  if (index !== -1) {
    CARS.splice(index, 1);
  }
}
