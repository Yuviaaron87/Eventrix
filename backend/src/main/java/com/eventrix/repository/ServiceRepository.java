package com.eventrix.repository;

import com.eventrix.model.EventService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ServiceRepository extends JpaRepository<EventService, Long> {
    EventService findByServiceName(String serviceName);
}
