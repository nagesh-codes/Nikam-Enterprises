package com.nikamenterprises.config;

import com.nikamenterprises.entity.Category;
import com.nikamenterprises.entity.Product;
import com.nikamenterprises.entity.Role;
import com.nikamenterprises.entity.User;
import com.nikamenterprises.repository.CategoryRepository;
import com.nikamenterprises.repository.ProductRepository;
import com.nikamenterprises.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.seed.enabled:true}")
    private boolean seedEnabled;

    public DataInitializer(UserRepository userRepository,
                           CategoryRepository categoryRepository,
                           ProductRepository productRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!seedEnabled) {
            return;
        }

        seedUsers();
        if (categoryRepository.count() == 0) {
            seedCatalog();
        }
    }

    private void seedUsers() {
        if (!userRepository.existsByEmail("admin@nikamenterprises.com")) {
            User admin = new User();
            admin.setFullName("Vikram Nikam (Admin)");
            admin.setEmail("admin@nikamenterprises.com");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setPhone("9822011223");
            admin.setAddress("Nikam Towers, MG Road");
            admin.setCity("Pune");
            admin.setState("Maharashtra");
            admin.setPincode("411001");
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
        }

        if (!userRepository.existsByEmail("customer@nikamenterprises.com")) {
            User customer = new User();
            customer.setFullName("Aarav Sharma");
            customer.setEmail("customer@nikamenterprises.com");
            customer.setPassword(passwordEncoder.encode("Customer@123"));
            customer.setPhone("9876543210");
            customer.setAddress("42FC Road, Shivajinagar");
            customer.setCity("Pune");
            customer.setState("Maharashtra");
            customer.setPincode("411004");
            customer.setRole(Role.CUSTOMER);
            userRepository.save(customer);
        }
    }

    private void seedCatalog() {
        Category laptops = categoryRepository.save(new Category(
                "Laptops", "laptops",
                "High-performance ultrabooks, workstations, and gaming laptops",
                "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80"
        ));
        Category smartphones = categoryRepository.save(new Category(
                "Smartphones", "smartphones",
                "Flagship 5G smartphones with pro-grade cameras",
                "https://images.unsplash.com/photo-1702184117235-56002cb13663?auto=format&fit=crop&w=800&q=80"
        ));
        Category audio = categoryRepository.save(new Category(
                "Audio & Headphones", "audio",
                "Active noise-cancelling headphones, earbuds, and portable speakers",
                "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80"
        ));
        Category wearables = categoryRepository.save(new Category(
                "Smartwatches", "smartwatches",
                "Fitness trackers and flagship smartwatches",
                "https://images.unsplash.com/photo-1598516802414-50a01bee818d?auto=format&fit=crop&w=800&q=80"
        ));
        Category cameras = categoryRepository.save(new Category(
                "Cameras", "cameras",
                "Mirrorless & DSLR cameras for creators and pros",
                "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
        ));
        Category tvMonitors = categoryRepository.save(new Category(
                "TV & Monitors", "tv-monitors",
                "4K QLED Smart TVs and UltraWide creator monitors",
                "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80"
        ));
        Category gaming = categoryRepository.save(new Category(
                "Gaming", "gaming",
                "Next-gen consoles, mechanical keyboards, and precision gaming gear",
                "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80"
        ));
        Category tablets = categoryRepository.save(new Category(
                "Tablets & Accessories", "tablets-accessories",
                "Pro tablets, styluses, keyboards, and productivity essentials",
                "https://images.unsplash.com/photo-1516163109866-e9d98630a0a6?auto=format&fit=crop&w=800&q=80"
        ));

        Map<String, Category> cats = Map.of(
                "laptops", laptops,
                "smartphones", smartphones,
                "audio", audio,
                "wearables", wearables,
                "cameras", cameras,
                "tv", tvMonitors,
                "gaming", gaming,
                "tablets", tablets
        );

        List<Product> products = List.of(
            buildProduct(
                "MacBook Pro 16\" M3 Pro", "macbook-pro-16-m3-pro", "Apple",
                "Supercharged by the M3 Pro chip with a stunning 16.2-inch Liquid Retina XDR display, 18GB unified memory, and up to 22 hours of battery life for demanding creative workflows.",
                "239900", "249900", 14,
                "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
                "Processor: Apple M3 Pro (12-Core CPU, 18-Core GPU)\nMemory: 18GB Unified RAM\nStorage: 512GB NVMe SSD\nDisplay: 16.2\" Liquid Retina XDR 120Hz\nPorts: 3x Thunderbolt 4, HDMI, SDXC, MagSafe 3",
                4.9, 128, true, 12, cats.get("laptops")
            ),
            buildProduct(
                "ASUS ROG Strix G16 Gaming Laptop", "asus-rog-strix-g16", "ASUS",
                "Built for esports dominance with Intel Core i9-14900HX, NVIDIA GeForce RTX 4070 8GB GPU, ROG Nebula 240Hz display, and Tri-Fan intelligent cooling.",
                "144990", "169990", 9,
                "https://images.unsplash.com/photo-1610366398516-46da9dec5931?auto=format&fit=crop&w=800&q=80",
                "Processor: Intel Core i9-14900HX\nGraphics: NVIDIA RTX 4070 8GB GDDR6\nRAM: 16GB DDR5 5600MHz\nStorage: 1TB PCIe 4.0 SSD\nDisplay: 16\" QHD+ 240Hz 3ms",
                4.7, 84, true, 24, cats.get("laptops")
            ),
            buildProduct(
                "Dell XPS 15 OLED Creator Edition", "dell-xps-15-oled", "Dell",
                "InfinityEdge 3.5K OLED touch display paired with CNC machined aluminum chassis, Core i7 H-series power, and studio-grade color accuracy.",
                "159990", "179990", 11,
                "https://images.unsplash.com/photo-1499678329028-101435549a4e?auto=format&fit=crop&w=800&q=80",
                "Processor: Intel Core i7-13700H\nGraphics: NVIDIA RTX 4060 8GB\nRAM: 32GB DDR5\nStorage: 1TB NVMe SSD\nDisplay: 15.6\" 3.5K OLED Touch",
                4.6, 52, false, 12, cats.get("laptops")
            ),
            buildProduct(
                "MacBook Air 15\" M3 Ultrabook", "macbook-air-15-m3", "Apple",
                "Impossibly thin and fanless 15.3-inch powerhouse featuring M3 silicon, MagSafe charging, 6-speaker spatial audio, and all-day portability.",
                "124900", "134900", 20,
                "https://images.unsplash.com/photo-1559163479-98365644374a?auto=format&fit=crop&w=800&q=80",
                "Chip: Apple M3 8-Core CPU / 10-Core GPU\nRAM: 16GB Unified Memory\nStorage: 512GB SSD\nWeight: 1.51 kg\nBattery: Up to 18 Hours",
                4.8, 96, false, 12, cats.get("laptops")
            ),
            buildProduct(
                "iPhone 15 Pro Max 256GB", "iphone-15-pro-max-256", "Apple",
                "Forged in aerospace-grade titanium with the A17 Pro chip, 5x Telephoto pro camera system, customizable Action button, and USB-C with USB 3 speeds.",
                "148900", "159900", 25,
                "https://images.unsplash.com/photo-1702184117235-56002cb13663?auto=format&fit=crop&w=800&q=80",
                "Display: 6.7\" Super Retina XDR ProMotion 120Hz\nChip: A17 Pro 3nm\nCamera: 48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto\nBuild: Natural Titanium\nConnectivity: 5G, Wi-Fi 6E, USB-C",
                4.9, 214, true, 12, cats.get("smartphones")
            ),
            buildProduct(
                "Samsung Galaxy S24 Ultra 5G", "samsung-galaxy-s24-ultra", "Samsung",
                "Galaxy AI flagship with built-in S Pen, 200MP Quad Telephoto camera, Snapdragon 8 Gen 3, and anti-reflective Gorilla Armor titanium frame.",
                "121999", "134999", 18,
                "https://images.unsplash.com/photo-1659535969472-3f4e2ad3a0be?auto=format&fit=crop&w=800&q=80",
                "Display: 6.8\" QHD+ Dynamic AMOLED 2X 120Hz\nProcessor: Snapdragon 8 Gen 3 for Galaxy\nRAM / Storage: 12GB / 256GB\nCamera: 200MP + 50MP + 12MP + 10MP\nBattery: 5000mAh with 45W Fast Charge",
                4.8, 175, true, 12, cats.get("smartphones")
            ),
            buildProduct(
                "Sony WH-1000XM5 Wireless ANC", "sony-wh-1000xm5", "Sony",
                "Industry-leading Dual Processor noise cancellation with 8 microphones, crystal-clear hands-free calling, multipoint Bluetooth, and 30-hour battery life.",
                "26990", "34990", 30,
                "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
                "Driver: 30mm Carbon Fiber Composite\nANC: Dual Processor V1 + QN1\nBattery: 30 Hours (ANC On)\nCharging: USB-C PD (3 min = 3 hrs)\nCodecs: LDAC, AAC, SBC",
                4.8, 310, true, 12, cats.get("audio")
            ),
            buildProduct(
                "Apple AirPods Pro (2nd Gen USB-C)", "apple-airpods-pro-2", "Apple",
                "H2-powered active noise cancellation up to 2x stronger, Adaptive Transparency, Personalized Spatial Audio, and MagSafe USB-C charging case.",
                "22900", "24900", 40,
                "https://images.unsplash.com/photo-1559614116-fddfb97492ff?auto=format&fit=crop&w=800&q=80",
                "Chip: Apple H2 Headphone Chip\nWater Resistance: IP54 Dust & Sweat\nBattery: 6 hrs buds / 30 hrs with case\nAudio: Adaptive Audio & Conversation Awareness\nCase: MagSafe USB-C with Speaker",
                4.8, 245, false, 12, cats.get("audio")
            ),
            buildProduct(
                "JBL Flip 6 Portable Bluetooth Speaker", "jbl-flip-6", "JBL",
                "Bold JBL Original Pro Sound with 2-way speaker system, IP67 waterproof and dustproof rugged design, PartyBoost pairing, and 12 hours of playtime.",
                "9499", "13999", 45,
                "https://images.unsplash.com/photo-1549638767-0ccf6cb1281b?auto=format&fit=crop&w=800&q=80",
                "Output Power: 30W RMS\nWaterproof Rating: IP67\nBluetooth: v5.1\nBattery Life: 12 Hours\nCharging: USB-C",
                4.6, 164, false, 12, cats.get("audio")
            ),
            buildProduct(
                "Apple Watch Ultra 2 GPS + Cellular", "apple-watch-ultra-2", "Apple",
                "Rugged 49mm titanium case with 3000-nit Always-On Retina display, precision dual-frequency GPS, S9 SiP with Double Tap gesture, and 36-hour battery.",
                "84900", "89900", 12,
                "https://images.unsplash.com/photo-1598516802414-50a01bee818d?auto=format&fit=crop&w=800&q=80",
                "Case: 49mm Aerospace Titanium\nBrightness: 3000 nits\nWater Resistance: 100m / EN13319 Dive\nSensors: Blood Oxygen, ECG, Temp, Depth\nBattery: Up to 36 hrs (72 hrs Low Power)",
                4.9, 91, true, 12, cats.get("wearables")
            ),
            buildProduct(
                "Apple Watch Series 9 Aluminum 45mm", "apple-watch-series-9", "Apple",
                "Smarter, brighter, and mightier with S9 SiP, Double Tap controls, comprehensive health tracking, and fast USB-C charging.",
                "41900", "44900", 22,
                "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=800&q=80",
                "Display: Always-On Retina 2000 nits\nSize: 45mm Midnight Aluminum\nHealth: ECG, Heart Rate, Sleep Stages\nStorage: 64GB\nWater Resistance: 50m Swimproof",
                4.7, 112, false, 12, cats.get("wearables")
            ),
            buildProduct(
                "Sony Alpha A7 IV Mirrorless Camera", "sony-alpha-a7-iv", "Sony",
                "33MP full-frame Exmor R CMOS sensor, BIONZ XR processor, 4K 60p 10-bit video recording, and real-time Eye AF for hybrid photo and video creators.",
                "214990", "242990", 6,
                "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
                "Sensor: 33MP Full-Frame Exmor R\nVideo: 4K 60p 10-bit 4:2:2\nAutofocus: 759-point Fast Hybrid AF\nStabilization: 5-Axis In-Body IS\nMount: Sony E-Mount",
                4.9, 67, true, 24, cats.get("cameras")
            ),
            buildProduct(
                "Canon EOS R50 Content Creator Kit", "canon-eos-r50", "Canon",
                "Compact APS-C mirrorless camera with 24.2MP sensor, Dual Pixel CMOS AF II, uncropped 4K 30p video, and vari-angle touchscreen for vloggers.",
                "68990", "75990", 10,
                "https://images.unsplash.com/photo-1502982720700-baf97d4220a8?auto=format&fit=crop&w=800&q=80",
                "Sensor: 24.2MP APS-C CMOS\nLens Included: RF-S 18-45mm IS STM\nVideo: 4K 30p Oversampled from 6K\nBurst: 15 fps Electronic Shutter\nConnectivity: Wi-Fi, Bluetooth, USB-C",
                4.6, 48, false, 24, cats.get("cameras")
            ),
            buildProduct(
                "Samsung 65\" Neo QLED 4K Smart TV", "samsung-65-neo-qled-4k", "Samsung",
                "Quantum Matrix Technology with Mini LED backlighting, Neural Quantum Processor 4K, Dolby Atmos 60W speakers, and 120Hz Motion Xcelerator Turbo+.",
                "139990", "174990", 7,
                "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80",
                "Screen Size: 65 Inch (163 cm)\nResolution: 4K Ultra HD (3840x2160) 120Hz\nHDR: Quantum HDR 24x\nAudio: 60W Dolby Atmos Object Tracking\nPorts: 4x HDMI 2.1, 2x USB",
                4.8, 103, true, 24, cats.get("tv")
            ),
            buildProduct(
                "LG 34\" UltraWide Curved QHD Monitor", "lg-34-ultrawide-qhd", "LG",
                "21:9 Curved WQHD IPS display with 99% sRGB coverage, USB-C 90W power delivery, 100Hz refresh rate, and ergonomic height-adjustable stand.",
                "44990", "56000", 13,
                "https://images.unsplash.com/photo-1528873981-36c6afde7b9d?auto=format&fit=crop&w=800&q=80",
                "Panel: 34\" Curved IPS (3440x1440)\nRefresh Rate: 100Hz\nColor: sRGB 99% / HDR10\nConnectivity: USB-C (90W PD), 2x HDMI, DP\nAudio: MaxxAudio 2x7W Speakers",
                4.7, 79, false, 36, cats.get("tv")
            ),
            buildProduct(
                "Sony PlayStation 5 Slim Console (1TB)", "sony-ps5-slim-1tb", "Sony",
                "Experience lightning-fast loading with an ultra-high-speed 1TB SSD, deeper immersion with DualSense haptic feedback, ray tracing, and 4K 120fps gaming.",
                "52990", "54990", 16,
                "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=800&q=80",
                "Storage: 1TB Custom NVMe SSD\nOutput: Up to 4K 120Hz / 8K Support\nController: DualSense Wireless Included\nAudio: Tempest 3D AudioTech\nOptical Drive: Ultra HD Blu-ray",
                4.9, 320, true, 12, cats.get("gaming")
            ),
            buildProduct(
                "Keychron K2 Pro Wireless Mechanical Keyboard", "keychron-k2-pro", "Keychron",
                "QMK/VIA programmable 75% hot-swappable mechanical keyboard with PBT keycaps, Mac/Windows layout, and tri-mode Bluetooth + USB-C connectivity.",
                "8999", "10999", 35,
                "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
                "Layout: 75% Compact (84 Keys)\nSwitches: Hot-Swappable Keychron K Pro Brown\nKeycaps: Double-Shot OSA PBT\nBattery: 4000mAh (Up to 240 hrs)\nCompatibility: macOS, Windows, Linux",
                4.7, 140, false, 12, cats.get("gaming")
            ),
            buildProduct(
                "Logitech MX Master 3S Wireless Mouse", "logitech-mx-master-3s", "Logitech",
                "8000 DPI Darkfield sensor that tracks on glass, MagSpeed electromagnetic scrolling, Quiet Clicks, and Flow multi-device control.",
                "8495", "10995", 28,
                "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
                "Sensor: 8000 DPI Optical (Tracks on Glass)\nScroll: MagSpeed Electromagnetic Wheel\nConnectivity: Bluetooth + Logi Bolt USB\nMulti-Device: Up to 3 Devices\nBattery: 70 Days USB-C Rechargeable",
                4.8, 195, false, 24, cats.get("gaming")
            ),
            buildProduct(
                "iPad Pro 12.9\" M2 Wi-Fi 256GB", "ipad-pro-12-9-m2", "Apple",
                "Astonishing performance with the Apple M2 chip, Liquid Retina XDR mini-LED display, Wi-Fi 6E, and pro-level Apple Pencil hover experience.",
                "109900", "119900", 15,
                "https://images.unsplash.com/photo-1516163109866-e9d98630a0a6?auto=format&fit=crop&w=800&q=80",
                "Display: 12.9\" Liquid Retina XDR 120Hz\nChip: Apple M2 8-Core CPU / 10-Core GPU\nStorage: 256GB\nPorts: Thunderbolt / USB 4\nCamera: 12MP Wide + 10MP Ultra Wide + LiDAR",
                4.9, 134, false, 12, cats.get("tablets")
            )
        );

        productRepository.saveAll(products);
    }

    private Product buildProduct(String name, String slug, String brand, String description,
                                 String price, String mrp, int stock, String imageUrl,
                                 String specs, double rating, int reviewCount, boolean featured,
                                 int warrantyMonths, Category category) {
        Product p = new Product();
        p.setName(name);
        p.setSlug(slug);
        p.setBrand(brand);
        p.setDescription(description);
        p.setPrice(new BigDecimal(price));
        p.setMrp(new BigDecimal(mrp));
        p.setStock(stock);
        p.setImageUrl(imageUrl);
        p.setSpecs(specs);
        p.setRating(rating);
        p.setReviewCount(reviewCount);
        p.setFeatured(featured);
        p.setWarrantyMonths(warrantyMonths);
        p.setCategory(category);
        return p;
    }
}
