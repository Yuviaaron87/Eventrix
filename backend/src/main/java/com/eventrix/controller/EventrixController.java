package com.eventrix.controller;

import com.eventrix.model.Booking;
import com.eventrix.model.Contact;
import com.eventrix.model.EventService;
import com.eventrix.model.Gallery;
import com.eventrix.service.EventrixService;
import com.eventrix.repository.BookingRepository;
import com.eventrix.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Vite default port
public class EventrixController {

    @Autowired
    private EventrixService eventrixService;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private ContactRepository contactRepository;

    @PostMapping("/contact")
    public Contact submitContact(@RequestBody Contact contact) {
        return eventrixService.saveContact(contact);
    }

    @PostMapping("/book-event")
    public Booking bookEvent(@RequestBody Booking booking) {
        return eventrixService.saveBooking(booking);
    }

    @PostMapping("/verify-payment")
    public ResponseEntity<?> verifyPayment(@RequestBody Map<String, String> data) {
        boolean isValid = eventrixService.verifyPayment(data);
        if (isValid) {
            return ResponseEntity.ok(Map.of("status", "success", "message", "Payment verified successfully"));
        } else {
            return ResponseEntity.status(400).body(Map.of("status", "failure", "message", "Invalid payment signature"));
        }
    }

    @GetMapping("/services")
    public List<EventService> getServices() {
        return eventrixService.getAllServices();
    }

    @GetMapping("/services/{id}")
    public ResponseEntity<EventService> getService(@PathVariable Long id) {
        EventService service = eventrixService.getServiceById(id);
        if (service != null) {
            return ResponseEntity.ok(service);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/gallery")
    public List<Gallery> getGallery(@RequestParam(required = false) String category) {
        if (category != null) {
            return eventrixService.getGalleryByCategory(category);
        }
        return eventrixService.getAllGallery();
    }

    // Admin APIs
    @GetMapping("/admin/bookings")
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @GetMapping("/admin/contacts")
    public List<Contact> getAllContacts() {
        return contactRepository.findAll();
    }
}
