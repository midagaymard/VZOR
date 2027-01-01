import { generateDates } from "../utils/generateDates.js";

export const selectDateLabel = (state) =>
    generateDates(3).find(
        date => date.id === state.selectedDate
    )?.label ?? state.selectedDate;