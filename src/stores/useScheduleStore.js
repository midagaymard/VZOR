import { create } from "zustand";
import { generateDates } from "../utils/generateDates.js";
import { times } from "../data/times.js";
import { isSessionAvailable } from "../utils/isSessionAvailable.js";

export const useScheduleStore = create((set, get) => ({
    selectedDate: generateDates(1)[0].id,

    selectedTime: null,

    selectDate: (date) => {
        if(get().selectedDate === date) return;

        set({
            selectedDate: date,
            selectedTime: null,
        });
    },

    selectTime: (time) => {
        const { selectedDate } = get();
        if(!times.includes(time)) return;
        if(!isSessionAvailable(selectedDate, time)) return;

        set({ selectedTime: time });
    }
}))