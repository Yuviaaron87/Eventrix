package com.eventrix.model;

import jakarta.persistence.*;

@Entity
@Table(name = "services")
public class EventService {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String serviceName;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String imageUrl;
    
    private Double rating;
    private Integer reviewCount;
    
    @Column(columnDefinition = "TEXT")
    private String includedServices;
    
    @Column(columnDefinition = "TEXT")
    private String whyChoose;
    
    @Column(columnDefinition = "TEXT")
    private String exampleReview;

    @Column(columnDefinition = "TEXT")
    private String fullDetails;

    @Column(columnDefinition = "TEXT")
    private String moreImages;

    @Column(columnDefinition = "TEXT")
    private String vendorsList;

    private Double price;
    private Double offerPrice;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getServiceName() {
        return serviceName;
    }

    public void setServiceName(String serviceName) {
        this.serviceName = serviceName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public Integer getReviewCount() {
        return reviewCount;
    }

    public void setReviewCount(Integer reviewCount) {
        this.reviewCount = reviewCount;
    }

    public String getIncludedServices() {
        return includedServices;
    }

    public void setIncludedServices(String includedServices) {
        this.includedServices = includedServices;
    }

    public String getWhyChoose() {
        return whyChoose;
    }

    public void setWhyChoose(String whyChoose) {
        this.whyChoose = whyChoose;
    }

    public String getExampleReview() {
        return exampleReview;
    }

    public void setExampleReview(String exampleReview) {
        this.exampleReview = exampleReview;
    }

    public String getFullDetails() {
        return fullDetails;
    }

    public void setFullDetails(String fullDetails) {
        this.fullDetails = fullDetails;
    }

    public String getMoreImages() {
        return moreImages;
    }

    public void setMoreImages(String moreImages) {
        this.moreImages = moreImages;
    }

    public String getVendorsList() {
        return vendorsList;
    }

    public void setVendorsList(String vendorsList) {
        this.vendorsList = vendorsList;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Double getOfferPrice() {
        return offerPrice;
    }

    public void setOfferPrice(Double offerPrice) {
        this.offerPrice = offerPrice;
    }
}
