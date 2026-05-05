package com.eventrix.config;

import com.eventrix.model.EventService;
import com.eventrix.model.Gallery;
import com.eventrix.repository.ServiceRepository;
import com.eventrix.repository.GalleryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner initDatabase(ServiceRepository serviceRepo, GalleryRepository galleryRepo) {
        return args -> {
            // Seed or Update Services
            upsertService(serviceRepo, "WEDDING PLANNERS", 
                "Our professional wedding planners manage every detail of your special day to ensure a flawless and unforgettable celebration.",
                "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200",
                4.9, 320,
                "Wedding theme planning,Venue arrangement,Stage & mandap setup,Guest coordination,Complete wedding day management",
                "Experienced event planners,Customized wedding themes,Stress-free event execution",
                "\"Our wedding was beautifully organized. Everything from decoration to catering was perfect!\"",
                "As premier wedding planners, we offer comprehensive services including: Venue selection and management, creative theme development, stage and mandap decorations, floral arrangements, photography and videography coordination, guest hospitality, and complete timeline management. We ensure your traditional or modern wedding is executed to perfection.",
                150000.0, 125000.0,
                "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600,https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600",
                "Chennai Wedding Bliss|4.9|+91 98765 43210|bliss@chennaiwed.com|https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=300|120+,Madurai Royal Events|4.8|+91 87654 32109|royal@maduraievents.com|https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=300|85+,Coimbatore Dream Weddings|4.7|+91 76543 21098|dream@coimbatorewed.com|https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=300|60+"
            );

            upsertService(serviceRepo, "BIRTHDAY EVENTS",
                "Celebrate your birthday with creative decorations, entertainment, and joyful arrangements.",
                "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=1200",
                4.7, 210,
                "Birthday theme decoration,Balloon & stage decoration,Cake table setup,DJ music & fun activities,Photography for birthday moments",
                "Unique party themes,Fun entertainment activities,Perfect for kids & adults",
                "\"The decoration and DJ music made the birthday party amazing. Kids loved it!\"",
                "Make your birthday unforgettable with our end-to-end event management. We provide: Themed balloon decor, customized backdrops, professional entertainers (clowns, magicians), high-quality sound systems, and dedicated birthday photography. Whether it's a 1st birthday or a 50th, we bring the magic.",
                45000.0, 35000.0,
                "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=600",
                "Kids Party Zone Chennai|4.8|+91 91234 56789|party@chennaikids.com|https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=300|150+,Trichy Fun Events|4.6|+91 82345 67890|fun@trichyevents.com|https://images.unsplash.com/photo-1533294485618-f58a9dd0375d?auto=format&fit=crop&q=80&w=300|90+"
            );

            upsertService(serviceRepo, "DECORATION SERVICES",
                "We provide elegant and creative decoration services for all types of events.",
                "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200",
                4.8, 280,
                "Stage & backdrop decoration,Flower arrangements,Entrance decoration,Table & seating décor,Theme-based event decoration",
                "Creative designers,Premium décor materials,Custom event themes",
                "\"The decoration looked stunning and completely transformed the venue.\"",
                "Our decoration services cover: Grand stage decorations with custom backdrops, exquisite flower arrangements (real and artificial), thematic entrance decor, elegant table and chair styling, and mood lighting. We specialize in transforming any space into a dream venue for weddings, receptions, and corporate events.",
                80000.0, 65000.0,
                "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600,https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=600",
                "Salem Floral Decorators|4.9|+91 94432 12345|salem@floraldecor.com|https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=300|200+,Erode Theme Makers|4.7|+91 94444 55555|erode@thememakers.com|https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=300|110+"
            );

            upsertService(serviceRepo, "DJ MUSIC & ENTERTAINMENT",
                "Bring life to your event with energetic DJ music and entertainment.",
                "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200",
                4.6, 190,
                "Professional DJ setup,High-quality sound system,Dance floor music,Party lighting effects,Custom music playlist",
                "Experienced DJs,Modern sound systems,Crowd engagement & entertainment",
                "\"The DJ music kept everyone dancing all night. Great entertainment!\"",
                "Get the party started with our professional DJ and entertainment packages. We provide: High-fidelity sound systems, intelligent lighting, smoke machines, LED dance floors, and professional DJs who can mix any genre. We also coordinate live bands and traditional performers for a complete entertainment experience.",
                30000.0, 25000.0,
                "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600",
                "Chennai Beats DJ|4.7|+91 99988 77766|beats@chennaidj.com|https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300|300+,Vellore Music Hub|4.5|+91 88877 66655|hub@velloremusic.com|https://images.unsplash.com/photo-1514525253361-bee8a187499b?auto=format&fit=crop&q=80&w=300|180+"
            );

            upsertService(serviceRepo, "CATERING SERVICES",
                "Our catering service provides delicious and hygienic food options for all events.",
                "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1200",
                4.9, 350,
                "Veg & Non-Veg menu options,Multi-cuisine dishes,Buffet & live counters,Professional serving staff,Quality food preparation",
                "Fresh ingredients,Professional chefs,Customized event menus",
                "\"The food was excellent and all guests appreciated the catering service.\"",
                "Delight your guests with our premium catering services. We offer: [VEGETARIAN MENU] Traditional South Indian Sadhya, North Indian Deluxe Thali, Chinese Starters, and Continental Main Course. [NON-VEGETARIAN MENU] Hyderabadi Biryani, Malabar Chicken Curry, Grilled Fish, and Mutton Specialties. [SNACKS & DRINKS] Fresh Fruit Juices, Mocktails, Hot Snacks (Samosa, Cutlets), and a variety of desserts. Our service includes professional serving staff, elegant buffet setups, and top-tier hygiene standards.",
                1200.0, 950.0,
                "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=600,https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600,https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600,https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=600",
                "Annapoorna Catering Coimbatore|4.9|+91 94455 66677|info@annapoorna.com|https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=300|500+,Thalappakatti Catering Dindigul|4.8|+91 95566 77788|catering@thalappakatti.com|https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=300|450+,Madurai Muniyandi Vilas|4.7|+91 96677 88899|order@muniyandi.com|https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=300|380+"
            );

            upsertService(serviceRepo, "PHOTOGRAPHY & VIDEOGRAPHY",
                "Capture every precious moment of your event with our professional services.",
                "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200",
                4.8, 260,
                "Traditional photography,Candid photography,Event videography,Cinematic highlight videos,Pre-event photo shoots",
                "High-quality cameras,Creative photography team,Professional editing",
                "\"The photos and videos captured our special moments perfectly.\"",
                "Preserve your memories with our professional imaging services. We provide: High-resolution Candid and Traditional photography, 4K Cinematic Videography, Drone shots, and live streaming services. Our package includes professionally edited albums and highlight videos that tell your event's story beautifully.",
                60000.0, 50000.0,
                "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600",
                "Chennai Candid Frames|4.9|+91 90001 23456|frames@chennaiphoto.com|https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=300|250+,Kanyakumari Sea Views|4.7|+91 91112 34567|sea@kkyphoto.com|https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&q=80&w=300|140+"
            );

            // Seed Gallery
            if (galleryRepo.count() == 0) {
                Gallery g1 = new Gallery(); g1.setCategory("Wedding"); g1.setImageUrl("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800");
                Gallery g2 = new Gallery(); g2.setCategory("Wedding"); g2.setImageUrl("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800");
                Gallery g3 = new Gallery(); g3.setCategory("Birthday"); g3.setImageUrl("https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=800");
                Gallery g4 = new Gallery(); g4.setCategory("Corporate"); g4.setImageUrl("https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800");
                Gallery g5 = new Gallery(); g5.setCategory("Decoration"); g5.setImageUrl("https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&q=80&w=800");
                Gallery g6 = new Gallery(); g6.setCategory("Party"); g6.setImageUrl("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800");
                
                galleryRepo.saveAll(Arrays.asList(g1, g2, g3, g4, g5, g6));
            }
        };
    }

    private void upsertService(ServiceRepository repo, String name, String desc, String img, Double rating, Integer reviews, String included, String why, String review, String details, Double price, Double offerPrice, String moreImgs, String vendors) {
        EventService s = repo.findByServiceName(name);
        if (s == null) {
            s = new EventService();
            s.setServiceName(name);
        }
        s.setDescription(desc);
        s.setImageUrl(img);
        s.setRating(rating);
        s.setReviewCount(reviews);
        s.setIncludedServices(included);
        s.setWhyChoose(why);
        s.setExampleReview(review);
        s.setFullDetails(details);
        s.setPrice(price);
        s.setOfferPrice(offerPrice);
        s.setMoreImages(moreImgs);
        s.setVendorsList(vendors);
        repo.save(s);
    }
}
