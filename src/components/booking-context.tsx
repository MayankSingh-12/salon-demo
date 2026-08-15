import { createContext, useContext } from "react";

export type BookingContextValue = { openBooking: (service?: string) => void };

export const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
    const context = useContext(BookingContext);
    if (!context) throw new Error("useBooking must be used inside SiteShell");
    return context;
}
