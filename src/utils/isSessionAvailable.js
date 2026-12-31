export const isSessionAvailable = (date, time) => {
    const now = new Date();

    const sessionDate = new Date(`${date}T${time}`);

    return sessionDate > now;
}