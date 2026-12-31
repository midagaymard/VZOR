import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCinemaStore = create(
    persist(
        (set, get) => ({
            selectedSeats: [],
            bookedSeats: [],
            isModalOpen: false,
            isLoading: false,
            error: null,

            bookSeats: async () => {
                const { selectedSeats, bookedSeats, isLoading} = get();
                if(isLoading || selectedSeats.length === 0) return;

                set({
                    isLoading: true,
                    error: null,
                });

                try {
                    await new Promise((resolve, reject) => {
                        setTimeout(() => {
                            if(Math.random() < 0.3) reject("Не удалось забронировать места");
                            else resolve();
                        }, 2000);
                    });

                    set({
                        bookedSeats: [...bookedSeats, ...selectedSeats],
                        selectedSeats: [],
                        isModalOpen: false,
                    });
                } catch(e) {
                    set({ error: e });
                } finally {
                    set({ isLoading: false });
                }
            },

            toggleSeat : (id) => set((state) => {
                if (state.isLoading || state.bookedSeats.includes(id)) return state;
                if(state.selectedSeats.includes(id)) return { selectedSeats: state.selectedSeats.filter(seat => seat !== id) };
                else return { selectedSeats: [...state.selectedSeats, id] };
            }),

            clearSeats: () => {
                if(get().isLoading) return;
                set({ selectedSeats: [] })
            },

            toggleModal: () => set((state) => ({
                isModalOpen: !state.isModalOpen,
                error: null,
            }))
        }),
        {
            name: "cinema-storage",

            partialize: (state) => ({
                selectedSeats: state.selectedSeats,
                bookedSeats: state.bookedSeats,
            })
        }
    )
);