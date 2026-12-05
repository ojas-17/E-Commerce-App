export interface Product{
    id: number,
    name: string,
    description: string,
    imageUrl: string,
    categoryValue: number,
    category: string,
    price: number,
    quantity: number
    vendor: {
        firstName: string
        lastName: string
    }
}