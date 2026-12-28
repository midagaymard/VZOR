import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCinemaStore = create(
    persist(
        (set) => ({
            selectedSeats: [],
            isModalOpen: false,
            isLoading: false,

            toggleSeat : (id) => set((state) => {
                if(state.selectedSeats.includes(id)) return { selectedSeats: state.selectedSeats.filter(seat => seat !== id) };
                else return { selectedSeats: [...state.selectedSeats, id] };
            }),

            clearSeats: () => set({ selectedSeats: [] }),

            toggleModal: () => set((state) => ({
                isModalOpen: !state.isModalOpen
            }))
        }),
        {
            name: "cinema-storage",

            partialize: (state) => ({
                selectedSeats: state.selectedSeats,
            })
        }
    )
);