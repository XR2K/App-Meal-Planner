import { Meal } from './types';
import { generateId } from './utils/helpers';

// Helper to create initial meals easily
const createMeal = (name: string, type: 'Carne' | 'Peixe' | 'Outro', lunch: boolean, dinner: boolean): Meal => ({
  id: generateId(), // Changed from crypto.randomUUID() to safe helper
  name,
  type,
  allowLunch: lunch,
  allowDinner: dinner
});

export const DEFAULT_MEALS: Meal[] = [
  createMeal("Almôndegas", "Carne", true, true),
  createMeal("Arroz de peixe", "Peixe", true, true),
  createMeal("Atum com massa e queijo no forno", "Peixe", true, false),
  createMeal("Bacalhau à Brás", "Peixe", true, true),
  createMeal("Bacalhau com broa", "Peixe", true, true),
  createMeal("Bacalhau com natas", "Peixe", true, true),
  createMeal("Bacalhau cozido", "Peixe", true, false),
  createMeal("Batata doce assada", "Outro", false, true),
  createMeal("Bifinhos com cogumelos e natas", "Carne", true, true),
  createMeal("Cachorro quente", "Carne", false, true),
  createMeal("Canja", "Outro", false, true),
  createMeal("Carne assada no tacho", "Carne", true, true),
  createMeal("Choco com ervilhas", "Peixe", true, false),
  createMeal("Costeleta do cachaço no forno", "Carne", true, false),
  createMeal("Costeletinhas na panela de pressão", "Carne", true, true),
  createMeal("Costeletinhas no forno", "Carne", true, false),
  createMeal("Dourada no forno", "Peixe", true, false),
  createMeal("Robalo no forno", "Peixe", true, false),
  createMeal("Empadão com arroz", "Carne", true, true),
  createMeal("Empadão com puré", "Carne", true, true),
  createMeal("Entremeada", "Carne", true, false),
  createMeal("Ervilhas com ovo escalfado", "Outro", true, true),
  createMeal("Espaguete à bolonhesa", "Carne", true, true),
  createMeal("Feijoada", "Carne", true, false),
  createMeal("Frango assado", "Carne", true, false),
  createMeal("Hambúrguer", "Carne", false, true),
  createMeal("Lasanha", "Carne", true, true),
  createMeal("Pastéis de bacalhau", "Peixe", true, true),
  createMeal("Patê de delícias com tostas", "Peixe", false, true),
  createMeal("Peito de frango recheado (queijo e fiambre)", "Carne", true, true),
  createMeal("Peixinhos da horta", "Outro", true, false),
  createMeal("Perna de peru no forno", "Carne", true, true),
  createMeal("Pernas de frango no forno", "Carne", true, true),
  createMeal("Pescada (filetes) com broa e cebola por baixo", "Peixe", true, true),
  createMeal("Pescada (filetes) com natas no forno", "Peixe", true, true),
  createMeal("Pescada (filetes) panados", "Peixe", true, true),
  createMeal("Pescada com natas", "Peixe", true, true),
  createMeal("Pescada cozida", "Peixe", true, true),
  createMeal("Pizza", "Outro", false, true),
  createMeal("Quiche", "Outro", false, true),
  createMeal("Rissóis", "Peixe", false, true),
  createMeal("Rolo de carne", "Carne", true, true),
  createMeal("Salada brasileira (salada de atum)", "Peixe", true, false),
  createMeal("Salmão grelhado", "Peixe", true, false),
  createMeal("Salsicha grelhada no forno", "Carne", true, false)
];