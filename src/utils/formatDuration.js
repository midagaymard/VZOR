export const formatDuration  = (t) => {
    if(t < 60) return `${t} мин`;
    const hours = Math.floor(t / 60);
    const minutes = Math.floor(t % 60);
    if(!minutes) return `${hours} ч`;
    return `${hours} ч ${minutes} мин`;
}