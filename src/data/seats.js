export const seats = Array.from({length: 40}, (_, i) => ({
    id: i + 1,
    row: Math.floor(i / 8) + 1,
    number: i % 8 + 1,
    price: 300,
    isBooked: false,
}));

export const rows = seats.reduce((acc, seat) => {
    const rowId = seat.row - 1;

    if(!acc[rowId]) {
        acc[rowId] = [];
    }

    acc[rowId].push(seat);

    return acc;
}, []);