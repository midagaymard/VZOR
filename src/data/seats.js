export const seats = Array.from({length: 40}, (_, i) => ({
    id: i + 1,
    row: Math.floor(i / 8) + 1,
    number: i % 8 + 1,
    price: 300,
    isBooked: false,
}));