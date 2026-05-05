package com.eventrix.service;

import com.eventrix.model.Booking;
import com.eventrix.model.Contact;
import com.eventrix.model.EventService;
import com.eventrix.model.Gallery;
import com.eventrix.repository.BookingRepository;
import com.eventrix.repository.ContactRepository;
import com.eventrix.repository.GalleryRepository;
import com.eventrix.repository.ServiceRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class EventrixService {
    @Value("${razorpay.key_id}")
    private String razorpayKeyId;

    @Value("${razorpay.key_secret}")
    private String razorpayKeySecret;

    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private ContactRepository contactRepository;
    
    @Autowired
    private ServiceRepository serviceRepository;
    
    @Autowired
    private GalleryRepository galleryRepository;

    public Booking saveBooking(Booking booking) {
        // Set amount based on event type
        Long amountInPaise = calculateAmount(booking.getEventType());
        booking.setAmount(amountInPaise);
        booking.setPaymentStatus("PENDING");
        
        Booking savedBooking = bookingRepository.save(booking);
        
        try {
            RazorpayClient razorpay = new RazorpayClient(razorpayKeyId, razorpayKeySecret);
            
            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", amountInPaise);
            orderRequest.put("currency", "INR");
            orderRequest.put("receipt", "receipt_" + savedBooking.getId());
            
            Order order = razorpay.orders.create(orderRequest);
            savedBooking.setRazorpayOrderId(order.get("id"));
            
            return bookingRepository.save(savedBooking);
        } catch (RazorpayException e) {
            e.printStackTrace();
            return savedBooking;
        }
    }

    private Long calculateAmount(String eventType) {
        switch (eventType) {
            case "Wedding": return 5000000L; // ₹50,000
            case "Corporate": return 3000000L; // ₹30,000
            case "Birthday": return 1000000L; // ₹10,000
            case "College Function": return 2000000L; // ₹20,000
            default: return 500000L; // ₹5,000 base
        }
    }

    public boolean verifyPayment(Map<String, String> data) {
        String razorpayOrderId = data.get("razorpay_order_id");
        String razorpayPaymentId = data.get("razorpay_payment_id");
        String razorpaySignature = data.get("razorpay_signature");

        try {
            JSONObject options = new JSONObject();
            options.put("razorpay_order_id", razorpayOrderId);
            options.put("razorpay_payment_id", razorpayPaymentId);
            options.put("razorpay_signature", razorpaySignature);

            boolean isValid = Utils.verifyPaymentSignature(options, razorpayKeySecret);
            
            if (isValid) {
                Booking booking = bookingRepository.findByRazorpayOrderId(razorpayOrderId);
                if (booking != null) {
                    booking.setPaymentStatus("PAID");
                    booking.setRazorpayPaymentId(razorpayPaymentId);
                    booking.setRazorpaySignature(razorpaySignature);
                    bookingRepository.save(booking);
                    return true;
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return false;
    }

    public Contact saveContact(Contact contact) {
        return contactRepository.save(contact);
    }

    public List<EventService> getAllServices() {
        return serviceRepository.findAll();
    }

    public EventService getServiceById(Long id) {
        return serviceRepository.findById(id).orElse(null);
    }

    public EventService getServiceByName(String name) {
        return serviceRepository.findByServiceName(name);
    }

    public List<Gallery> getAllGallery() {
        return galleryRepository.findAll();
    }

    public List<Gallery> getGalleryByCategory(String category) {
        return galleryRepository.findByCategory(category);
    }
}
