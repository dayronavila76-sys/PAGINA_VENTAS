export const WHATSAPP_NUMBER = '51987654321'
export const INSTAGRAM_HANDLE = 'brisaboutick'
export const EMAIL = 'ventas@dybitsolutions.pe'

export type Product = {
  id: string
  name: string
  price: number
  stock: number
  imageSrc: string | null
}

export type Category = {
  id: string
  label: string
  description: string
  products: Product[]
}

export function getWhatsAppUrl(productName: string, price: number): string {
  const message = encodeURIComponent(
    `Hola! Me interesa el siguiente producto de Brisaboutick:\n\n*${productName}*\nPrecio: S/. ${price}.00\n\n¿Tienen disponibilidad?`
  )
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
}

export const categories: Category[] = [
  {
    id: 'polos',
    label: 'Polos',
    description: 'Básicos y oversized. Piezas que no pasan de moda.',
    products: [
      { id: 'polo-01', name: 'Polo Urbano Clásico', price: 55, stock: 12, imageSrc: null },
      { id: 'polo-02', name: 'Polo Essential Black', price: 65, stock: 8, imageSrc: null },
      { id: 'polo-03', name: 'Polo Oversize Blanco', price: 70, stock: 5, imageSrc: null },
      { id: 'polo-04', name: 'Polo Crop Gris', price: 60, stock: 3, imageSrc: null },
    ],
  },
  {
    id: 'poleras',
    label: 'Poleras',
    description: 'Comodidad y actitud. Para los días que lo piden todo.',
    products: [
      { id: 'pol-01', name: 'Polera Hoodie Negro', price: 120, stock: 7, imageSrc: null },
      { id: 'pol-02', name: 'Polera Oversize Gris', price: 110, stock: 4, imageSrc: null },
      { id: 'pol-03', name: 'Polera Urbana Blanca', price: 115, stock: 6, imageSrc: null },
      { id: 'pol-04', name: 'Polera Zip Black', price: 130, stock: 2, imageSrc: null },
    ],
  },
  {
    id: 'shorts',
    label: 'Shorts',
    description: 'Versatilidad en cada movimiento. Del día a la noche.',
    products: [
      { id: 'sho-01', name: 'Short Cargo Negro', price: 80, stock: 10, imageSrc: null },
      { id: 'sho-02', name: 'Short Deportivo Gris', price: 70, stock: 9, imageSrc: null },
      { id: 'sho-03', name: 'Short Urbano Blanco', price: 75, stock: 5, imageSrc: null },
      { id: 'sho-04', name: 'Short Premium Cut', price: 85, stock: 3, imageSrc: null },
    ],
  },
  {
    id: 'camisas',
    label: 'Camisas',
    description: 'Elegancia relajada. El balance perfecto.',
    products: [
      { id: 'cam-01', name: 'Camisa Oversize Negra', price: 95, stock: 6, imageSrc: null },
      { id: 'cam-02', name: 'Camisa Lino Blanca', price: 105, stock: 4, imageSrc: null },
      { id: 'cam-03', name: 'Camisa Flanela Gris', price: 90, stock: 8, imageSrc: null },
      { id: 'cam-04', name: 'Camisa Urbana Rayada', price: 100, stock: 2, imageSrc: null },
    ],
  },
  {
    id: 'pantalones',
    label: 'Pantalones',
    description: 'Siluetas que definen. Cortes que transforman.',
    products: [
      { id: 'pan-01', name: 'Pantalón Cargo Negro', price: 140, stock: 5, imageSrc: null },
      { id: 'pan-02', name: 'Pantalón Slim Gris', price: 130, stock: 7, imageSrc: null },
      { id: 'pan-03', name: 'Jogger Urbano Negro', price: 120, stock: 4, imageSrc: null },
      { id: 'pan-04', name: 'Pantalón Wide Leg', price: 150, stock: 3, imageSrc: null },
    ],
  },
]
