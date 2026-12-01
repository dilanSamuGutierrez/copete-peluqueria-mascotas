// Precios de EJEMPLO en pesos colombianos. Negocio conceptual.
export const tamanos = [
  { id: "pequeno", nombre: "Pequeño", detalle: "hasta 10 kg" },
  { id: "mediano", nombre: "Mediano", detalle: "10 a 25 kg" },
  { id: "grande", nombre: "Grande", detalle: "más de 25 kg" },
  { id: "gato", nombre: "Gato", detalle: "cualquier tamaño" },
] as const;

export type Tamano = (typeof tamanos)[number]["id"];

export type Servicio = {
  id: string;
  nombre: string;
  incluye: string;
  duracion: string;
  precios: Record<Tamano, number>;
};

export const servicios: Servicio[] = [
  {
    id: "bano",
    nombre: "Baño completo",
    incluye: "Champú según el pelaje, secado a mano, cepillado, limpieza de oídos y corte de uñas.",
    duracion: "1 h",
    precios: { pequeno: 55000, mediano: 70000, grande: 90000, gato: 65000 },
  },
  {
    id: "corte",
    nombre: "Baño y corte",
    incluye: "Todo lo del baño más corte de raza, a tijera o a máquina. Gatos: corte león o higiénico.",
    duracion: "2 h",
    precios: { pequeno: 85000, mediano: 110000, grande: 140000, gato: 120000 },
  },
  {
    id: "deslanado",
    nombre: "Deslanado",
    incluye: "Para pelaje doble (golden, husky, pastor, persa): baño, soplado y retiro del subpelo muerto.",
    duracion: "1 h 30",
    precios: { pequeno: 75000, mediano: 95000, grande: 125000, gato: 95000 },
  },
  {
    id: "express",
    nombre: "Uñas, oídos y glándulas",
    incluye: "Sin baño. Para mantener el arreglo entre una visita y la siguiente.",
    duracion: "20 min",
    precios: { pequeno: 25000, mediano: 30000, grande: 35000, gato: 25000 },
  },
];

export const pesos = (v: number) => "$" + Math.round(v).toLocaleString("es-CO");

export const franjas = ["8:00", "10:30", "13:00", "15:30"];
