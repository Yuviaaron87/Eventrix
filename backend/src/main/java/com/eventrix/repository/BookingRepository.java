package com.eventrix.repository;

import com.eventrix.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    Booking findByRazorpayOrderId(String razorpayOrderId);
}
