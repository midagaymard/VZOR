export const generateDates = (n) => {
    const now = new Date();
    const labels = ["Сегодня", "Завтра", "Послезавтра"]
    const dates = [];

    for (let i = 0; i < n; i++) {
        const date = new Date(now);
        date.setDate(date.getDate() + i);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        dates.push({
            id: `${year}-${month}-${day}`,
            label: labels[i] ?? `${day}.${month}`,
    });
    }

    return dates;
}
