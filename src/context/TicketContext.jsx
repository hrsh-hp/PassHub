/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react';
import { useToast } from './ToastContext';
import { EVENTS } from '../constants';

const TicketContext = createContext();

export const useTicket = () => useContext(TicketContext);

export const TicketProvider = ({ children }) => {
    const [tickets, setTickets] = useState(() => {
        const stored = localStorage.getItem('velvetpass_tickets');
        return stored ? JSON.parse(stored) : [];
    });
    const { addToast } = useToast();

    const buyTicket = (eventId, ticketTypeId, quantity) => {
        const event = EVENTS.find(e => e.id === eventId);
        if (!event) {
            addToast('Event not found', 'error');
            return false;
        }

        const ticketType = event.ticketTypes.find(t => t.id === ticketTypeId);
        if (!ticketType) {
            addToast('Ticket type not found', 'error');
            return false;
        }

        if (ticketType.available < quantity) {
            addToast(`Only ${ticketType.available} tickets available`, 'error');
            return false;
        }

        const newTickets = [];
        for (let i = 0; i < quantity; i++) {
            newTickets.push({
                id: `ticket_${Date.now()}_${i}`,
                eventId,
                eventTitle: event.title,
                date: event.date,
                location: event.location,
                type: ticketType.name,
                price: ticketType.price,
                qrCode: `vp-${eventId}-${ticketTypeId}-${Date.now()}-${i}`,
                purchaseDate: new Date().toISOString()
            });
        }

        const updatedTickets = [...tickets, ...newTickets];
        setTickets(updatedTickets);
        localStorage.setItem('velvetpass_tickets', JSON.stringify(updatedTickets));

        // In a real app, we would update server state here.
        // For mock, we can't easily update the constant exported from another file without deeper state management,
        // so we'll just assume success.

        addToast(`Successfully purchased ${quantity} tickets!`, 'success');
        return true;
    };

    return (
        <TicketContext.Provider value={{ tickets, buyTicket }}>
            {children}
        </TicketContext.Provider>
    );
};
