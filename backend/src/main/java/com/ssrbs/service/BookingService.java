package com.ssrbs.service;

import com.ssrbs.entity.Booking;
import com.ssrbs.entity.Room;
import com.ssrbs.repository.BookingRepository;
import com.ssrbs.repository.RoomRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    public BookingService(BookingRepository bookingRepository, RoomRepository roomRepository) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking createBooking(Booking booking) {
        if (booking.getBookingDate() == null || booking.getBookingDate().isBlank()) {
            throw new RuntimeException("Booking date is required.");
        }

        LocalDate bookingDate = LocalDate.parse(booking.getBookingDate());
        if (bookingDate.isBefore(LocalDate.now())) {
            throw new RuntimeException("Booking date cannot be in the past.");
        }

        Room room = roomRepository.findById(booking.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + booking.getRoomId()));

        if (!Boolean.TRUE.equals(room.getAvailable())) {
            throw new RuntimeException("Room is not available for booking.");
        }

        int newOccupancy = room.getCurrentOccupancy() + 1;
        room.setCurrentOccupancy(newOccupancy);
        if (newOccupancy >= room.getCapacity()) {
            room.setAvailable(false);
        }
        roomRepository.save(room);

        booking.setReleased(false);
        return bookingRepository.save(booking);
    }

    public Booking releaseBooking(UUID bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + bookingId));

        booking.setReleased(true);

        Room room = roomRepository.findById(booking.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + booking.getRoomId()));

        int newOccupancy = Math.max(0, room.getCurrentOccupancy() - 1);
        room.setCurrentOccupancy(newOccupancy);
        room.setAvailable(true);
        roomRepository.save(room);

        return bookingRepository.save(booking);
    }

    public void cancelBooking(UUID id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));

        Room room = roomRepository.findById(booking.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + booking.getRoomId()));

        int newOccupancy = Math.max(0, room.getCurrentOccupancy() - 1);
        room.setCurrentOccupancy(newOccupancy);
        room.setAvailable(true);
        roomRepository.save(room);

        bookingRepository.deleteById(id);
    }
}
