// Dữ liệu thực đơn đầy đủ của Trà Hấu Hấu (Hotline / Zalo: 0937.400.444)
window.HAU_HAU_DATA = {
  shop: {
    name: "Trà Hấu Hấu",
    shortName: "Hấu Hấu",
    phoneDisplay: "0937.400.444",
    phoneRaw: "0937400444",
    zaloUrl: "https://zalo.me/0937400444",
    hours: "09:00 – 22:00 mỗi ngày",
    freeShipThreshold: 100000,
    shipFee: 15000,
    deliveryRadius: "Bán kính 3 km (20–30 phút)"
  },

  categories: [
    { id: "all", label: "Tất cả món", icon: "🍹" },
    { id: "tra-trai-cay", label: "Trà Trái Cây", icon: "🍑" },
    { id: "tra-sua", label: "Trà Sữa & Flan", icon: "🧋" },
    { id: "sua-tuoi-latte", label: "Sữa Tươi · Cacao · Latte", icon: "🍫" },
    { id: "ca-phe-do-nong", label: "Cà Phê & Đồ Nóng", icon: "☕" },
    { id: "soda", label: "Soda", icon: "🫧" },
    { id: "nuoc-ep-sua-chua", label: "Nước Ép & Sữa Chua", icon: "🍉" },
    { id: "an-vat", label: "Ăn Vặt Hấu Hấu", icon: "🍟" }
  ],

  optionConfigs: {
    standard: {
      sizes: [
        { id: "M", label: "Size M", price: 0 },
        { id: "L", label: "Up Size L", price: 10000 }
      ],
      sugars: ["100%", "70%", "50%", "30%", "0%"],
      ices: ["Bình thường", "Ít đá", "Riêng đá", "Không đá"],
      toppings: [
        { id: "tran-chau-den", label: "Trân châu đen", price: 5000 },
        { id: "tran-chau-trang", label: "Trân châu trắng", price: 5000 },
        { id: "banh-flan", label: "Bánh Flan", price: 7000 }
      ]
    },
    juice: {
      sizes: [
        { id: "M", label: "Size M", price: 0 },
        { id: "L", label: "Up Size L", price: 10000 }
      ],
      sugars: ["Bình thường", "Ít đường", "Không đường"],
      ices: ["Bình thường", "Ít đá", "Không đá"],
      toppings: [
        { id: "tran-chau-trang", label: "Trân châu trắng", price: 5000 }
      ]
    },
    yogurt: {
      sizes: [
        { id: "M", label: "Size M", price: 0 },
        { id: "L", label: "Up Size L", price: 10000 }
      ],
      sugars: ["Bình thường", "Ít đường"],
      ices: ["Bình thường", "Ít đá"],
      toppings: [
        { id: "tran-chau-trang", label: "Trân châu trắng", price: 5000 },
        { id: "tran-chau-den", label: "Trân châu đen", price: 5000 }
      ]
    },
    coffee: {
      sizes: [
        { id: "M", label: "Size M", price: 0 },
        { id: "L", label: "Up Size L", price: 10000 }
      ],
      sugars: ["Bình thường", "Ít đường", "Không đường"],
      ices: ["Bình thường", "Ít đá", "Không đá"],
      toppings: []
    },
    hot: {
      sizes: [
        { id: "M", label: "Size M", price: 0 },
        { id: "L", label: "Up Size L", price: 10000 }
      ],
      sugars: ["Bình thường", "Ít đường", "Không đường"],
      ices: [],
      toppings: []
    },
    hotLatte: {
      sizes: [
        { id: "M", label: "Size M", price: 0 },
        { id: "L", label: "Up Size L", price: 10000 }
      ],
      flavors: ["Dâu", "Đào", "Xoài", "Việt Quất"],
      sugars: ["Bình thường", "Ít đường", "Không đường"],
      ices: [],
      toppings: []
    },
    hotOrCold: {
      temps: ["Đá", "Nóng"],
      sizes: [
        { id: "M", label: "Size M", price: 0 },
        { id: "L", label: "Up Size L", price: 10000 }
      ],
      sugars: ["100%", "70%", "50%", "0%"],
      ices: ["Bình thường", "Ít đá", "Không đá"],
      toppings: [
        { id: "tran-chau-den", label: "Trân châu đen", price: 5000 },
        { id: "tran-chau-trang", label: "Trân châu trắng", price: 5000 },
        { id: "banh-flan", label: "Bánh Flan", price: 7000 }
      ]
    },
    dessert: {
      sizes: [],
      sugars: [],
      ices: [],
      toppings: [
        { id: "banh-flan", label: "Thêm Bánh Flan", price: 7000 },
        { id: "tran-chau-den", label: "Trân châu đen", price: 5000 }
      ]
    },
    combo: {
      variants: [
        { id: "50k", label: "Phần 50.000đ", price: 0 },
        { id: "70k", label: "Phần 70.000đ", price: 20000 },
        { id: "100k", label: "Phần 100.000đ", price: 50000 }
      ],
      sizes: [],
      sugars: [],
      ices: [],
      toppings: []
    },
    snack: {
      sizes: [],
      sugars: [],
      ices: [],
      toppings: []
    }
  },

  items: [
    // --- 1. TRÀ TRÁI CÂY ---
    { id: "tra-dao", name: "Trà Đào", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", featured: true, badge: "Bán chạy nhất", desc: "Hồng trà ủ lạnh thanh mát cùng đào miếng giòn ngọt và lá bạc hà tươi.", image: "./assets/products/01_tra_dao_2ly.png" },
    { id: "tra-dau-dong-du", name: "Trà Dâu Đông Du", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Vị dâu tây chua ngọt tự nhiên hòa quyện nền trà thơm dịu.", image: "./assets/products/04_tra_dau_dong_du_2ly.png" },
    { id: "tra-vai", name: "Trà Vải", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Trà lài thơm nhẹ kết hợp vải thiều mọng nước thanh mát.", image: "./assets/products/05_tra_vai_2ly.png" },
    { id: "tra-xoai", name: "Trà Xoài", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Xoài chín thơm lừng pha cùng trà xanh giải nhiệt ngày nắng.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-dua-luoi", name: "Trà Dưa Lưới", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Hương dưa lưới ngọt dịu, thanh khiết và dễ uống.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-nho", name: "Trà Nho", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Trà nho tím thơm mát, hậu vị ngọt thanh sảng khoái.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-oi", name: "Trà Ổi", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Ổi hồng thơm nức kết hợp nền trà thanh nhẹ.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-viet-quat", name: "Trà Việt Quất", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Sắc tím việt quất chua ngọt hài hòa cùng trà thanh mát.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-mang-cau", name: "Trà Mãng Cầu", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", badge: "Yêu thích", desc: "Mãng cầu xiêm dẻo thơm chua thanh, đánh thức vị giác.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-kiwi", name: "Trà Kiwi", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Vị kiwi xanh chua dịu mát lành, giàu vitamin.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-chanh-day", name: "Trà Chanh Dây", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Chanh dây tươi thơm nồng, giải khát cực đã.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-tac-xi-muoi", name: "Trà Tắc Xí Muội Trân Châu Trắng", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Chua ngọt mặn mà hài hòa, có sẵn trân châu trắng giòn sần sật.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-luu", name: "Trà Lựu", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Hương lựu đỏ ngọt thơm thanh tao, màu sắc bắt mắt.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-quyt", name: "Trà Quýt", price: 20000, category: "tra-trai-cay", subGroup: "Trà Trái Cây · 20k", customType: "standard", desc: "Vị quýt tươi thơm vỏ, chua ngọt dịu nhẹ.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-dau-tam", name: "Trà Dâu Tằm (theo mùa)", price: 25000, category: "tra-trai-cay", subGroup: "Trà Đặc Biệt & Theo Mùa · 25k", customType: "standard", tag: "Theo mùa", desc: "Dâu tằm ngâm thủ công chua ngọt đậm vị cùng trà thanh mát.", image: "./assets/products/04_tra_dau_dong_du_2ly.png" },
    { id: "tra-trai-cay", name: "Trà Trái Cây (theo mùa)", price: 25000, category: "tra-trai-cay", subGroup: "Trà Đặc Biệt & Theo Mùa · 25k", customType: "standard", tag: "Theo mùa", desc: "Tổng hợp nhiều loại trái cây tươi theo mùa đầy ắp vitamin.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-dua-hau-vai", name: "Trà Dưa Hấu Vải", price: 25000, category: "tra-trai-cay", subGroup: "Trà Đặc Biệt & Theo Mùa · 25k", customType: "standard", featured: true, badge: "Đặc sản quán", desc: "Món tủ Trà Hấu Hấu: dưa hấu đỏ ngọt mát quyện cùng vải thiều thơm lừng.", image: "./assets/products/05_tra_vai_2ly.png" },

    // --- 2. TRÀ SỮA & CHÈ FLAN ---
    { id: "ts-thai-xanh", name: "Trà Sữa Thái Xanh", price: 20000, category: "tra-sua", subGroup: "Trà Sữa Truyền Thống · 20k", customType: "standard", desc: "Trà Thái xanh thơm đặc trưng, béo nhẹ vừa miệng.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-matcha", name: "Trà Sữa Matcha", price: 20000, category: "tra-sua", subGroup: "Trà Sữa Truyền Thống · 20k", customType: "standard", desc: "Bột matcha thanh chát nhẹ hòa sữa tươi béo dịu.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-bac-ha", name: "Trà Sữa Bạc Hà", price: 20000, category: "tra-sua", subGroup: "Trà Sữa Truyền Thống · 20k", customType: "standard", desc: "The mát sảng khoái cùng vị trà sữa ngọt dịu.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-truyen-thong", name: "Trà Sữa Truyền Thống", price: 20000, category: "tra-sua", subGroup: "Trà Sữa Truyền Thống · 20k", customType: "standard", badge: "Bán chạy", desc: "Hồng trà đậm vị pha sữa béo ngậy đúng gu truyền thống.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-socola", name: "Trà Sữa Socola", price: 20000, category: "tra-sua", subGroup: "Trà Sữa Truyền Thống · 20k", customType: "standard", desc: "Socola đắng nhẹ quyện trà sữa thơm béo.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-kem-trung", name: "Trà Sữa Kem Trứng", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", featured: true, badge: "Yêu thích", desc: "Trà sữa đậm vị phủ lớp kem trứng nướng béo mịn thơm lừng.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-kem-muoi", name: "Trà Sữa Kem Muối", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", featured: true, badge: "Bán chạy", desc: "Lớp kem muối mặn nhẹ béo bùi cân bằng độ ngọt của trà sữa.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-kem-phomai", name: "Trà Sữa Kem Phô Mai", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Kem cheese sánh mịn đậm vị phô mai thơm béo.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-khoai-mon", name: "Trà Sữa Khoai Môn", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Khoai môn bùi thơm ngọt dịu, sắc tím dịu mắt.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-vi-dao", name: "Trà Sữa Vị Đào", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Hương đào thơm dịu hòa quyện sữa béo nhẹ.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-vi-dau", name: "Trà Sữa Vị Dâu", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Vị dâu tây ngọt ngào như sữa dâu tuổi thơ.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-vi-vai", name: "Trà Sữa Vị Vải", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Hương vải thanh ngọt quyện trà sữa mịn màng.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-vi-viet-quat", name: "Trà Sữa Vị Việt Quất", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Thơm mùi việt quất chua ngọt lạ miệng.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-vi-nho", name: "Trà Sữa Vị Nho", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Trà sữa hương nho tím thơm mát dịu nhẹ.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ts-vi-ca-phe", name: "Trà Sữa Vị Cà Phê", price: 25000, category: "tra-sua", subGroup: "Trà Sữa Kem & Vị · 25k", customType: "standard", desc: "Kết hợp thơm lừng giữa trà sữa và cà phê tỉnh táo.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "che-flan-sot-phomai", name: "Chè Flan Sốt Phô Mai", price: 25000, category: "tra-sua", subGroup: "Tráng Miệng · 25k/phần", customType: "dessert", unit: "phần", featured: true, badge: "Món hot", desc: "Bánh flan mềm mịn núng nính chan sốt phô mai béo ngậy đặc biệt.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },

    // --- 3. SỮA TƯƠI · CACAO · LATTE · OREO ---
    { id: "st-tran-chau-duong-den", name: "Sữa Tươi Chân Châu Đường Đen", price: 20000, category: "sua-tuoi-latte", subGroup: "Sữa Tươi · 20k/ly", customType: "standard", badge: "Bán chạy", desc: "Sữa tươi thanh trùng mát lạnh cùng trân châu nấu đường đen dẻo thơm.", image: "./assets/products/02_sua_tuoi_tran_chau_duong_den_2ly.png" },
    { id: "st-kem-trung-dua-nuong", name: "Sữa Tươi Kem Trứng Dừa Nướng", price: 20000, category: "sua-tuoi-latte", subGroup: "Sữa Tươi · 20k/ly", customType: "standard", featured: true, badge: "Best Seller", desc: "Sữa tươi béo nhẹ phủ kem trứng mịn và dừa nướng giòn thơm.", image: "./assets/products/02_sua_tuoi_tran_chau_duong_den_2ly.png" },
    { id: "st-kem-phomai-dua-nuong", name: "Sữa Tươi Kem Phô Mai Dừa Nướng", price: 20000, category: "sua-tuoi-latte", subGroup: "Sữa Tươi · 20k/ly", customType: "standard", desc: "Sữa tươi kết hợp kem phô mai mặn béo và topping dừa nướng giòn rụm.", image: "./assets/products/02_sua_tuoi_tran_chau_duong_den_2ly.png" },

    { id: "cacao-da-nong", name: "Cacao Đá / Nóng", price: 20000, category: "sua-tuoi-latte", subGroup: "Cacao (Đá / Nóng)", customType: "hotOrCold", desc: "Cacao nguyên chất đậm đà, chọn uống lạnh hoặc ấm nóng tùy thích.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "cacao-kem-muoi", name: "Cacao Kem Muối", price: 25000, category: "sua-tuoi-latte", subGroup: "Cacao (Đá / Nóng)", customType: "hotOrCold", desc: "Cacao đậm vị phủ lớp kem muối béo mặn cực cuốn.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "cacao-kem-trung", name: "Cacao Kem Trứng", price: 25000, category: "sua-tuoi-latte", subGroup: "Cacao (Đá / Nóng)", customType: "hotOrCold", desc: "Hương cacao thơm nồng quyện lớp kem trứng sánh mịn.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "cacao-phomai", name: "Cacao Phô Mai", price: 25000, category: "sua-tuoi-latte", subGroup: "Cacao (Đá / Nóng)", customType: "hotOrCold", desc: "Cacao hòa cùng lớp kem phô mai béo ngậy.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },

    { id: "latte-matcha", name: "Latte Matcha", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Matcha", customType: "standard", desc: "Matcha Nhật Bản đánh mịn cùng sữa tươi thanh mát.", image: "./assets/products/03_latte_matcha_dau_2ly.png" },
    { id: "latte-matcha-nho", name: "Latte Matcha Nho", price: 25000, category: "sua-tuoi-latte", subGroup: "Latte Matcha", customType: "standard", desc: "Hai tầng matcha và mứt nho ngọt thanh bắt mắt.", image: "./assets/products/03_latte_matcha_dau_2ly.png" },
    { id: "latte-matcha-dau", name: "Latte Matcha Dâu", price: 25000, category: "sua-tuoi-latte", subGroup: "Latte Matcha", customType: "standard", desc: "Matcha đậm đà kết hợp mứt dâu tây chua ngọt.", image: "./assets/products/03_latte_matcha_dau_2ly.png" },
    { id: "latte-matcha-dao", name: "Latte Matcha Đào", price: 25000, category: "sua-tuoi-latte", subGroup: "Latte Matcha", customType: "standard", badge: "Yêu thích", desc: "Vị đào thơm dịu nâng tầm hương matcha béo nhẹ.", image: "./assets/products/03_latte_matcha_dau_2ly.png" },
    { id: "latte-matcha-viet-quat", name: "Latte Matcha Việt Quất", price: 25000, category: "sua-tuoi-latte", subGroup: "Latte Matcha", customType: "standard", desc: "Sắc tím việt quất hòa lớp sữa matcha mượt mà.", image: "./assets/products/03_latte_matcha_dau_2ly.png" },
    { id: "latte-matcha-oi", name: "Latte Matcha Ổi", price: 25000, category: "sua-tuoi-latte", subGroup: "Latte Matcha", customType: "standard", desc: "Mới lạ với hương ổi hồng kết hợp trà xanh matcha.", image: "./assets/products/03_latte_matcha_dau_2ly.png" },
    { id: "latte-matcha-xoai", name: "Latte Matcha Xoài", price: 25000, category: "sua-tuoi-latte", subGroup: "Latte Matcha", customType: "standard", desc: "Xoài chín vàng thơm hòa quyện sữa tươi matcha.", image: "./assets/products/03_latte_matcha_dau_2ly.png" },

    { id: "latte-nho", name: "Latte Nho", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Vị · 20k", customType: "standard", desc: "Sữa tươi lắc cùng mứt nho dịu ngọt.", image: "./assets/sua-chua-soda.jpg" },
    { id: "latte-dao", name: "Latte Đào", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Vị · 20k", customType: "standard", desc: "Sữa tươi mát lành hòa quyện hương đào thơm nhẹ.", image: "./assets/sua-chua-soda.jpg" },
    { id: "latte-dau", name: "Latte Dâu", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Vị · 20k", customType: "standard", desc: "Sữa tươi dâu tây hồng phấn ngọt ngào.", image: "./assets/sua-chua-soda.jpg" },
    { id: "latte-viet-quat", name: "Latte Việt Quất", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Vị · 20k", customType: "standard", desc: "Latte sữa tươi thơm vị việt quất chua ngọt.", image: "./assets/sua-chua-soda.jpg" },
    { id: "latte-xoai", name: "Latte Xoài", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Vị · 20k", customType: "standard", desc: "Xoài chín sánh quyện cùng sữa tươi mát lạnh.", image: "./assets/sua-chua-soda.jpg" },
    { id: "latte-cacao", name: "Latte Cacao", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Vị · 20k", customType: "standard", desc: "Sữa tươi phủ tầng cacao thơm dịu dễ uống.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "latte-khoai-mon", name: "Latte Khoai Môn", price: 20000, category: "sua-tuoi-latte", subGroup: "Latte Vị · 20k", customType: "standard", desc: "Khoai môn nghiền mịn béo thơm cùng sữa tươi.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },

    { id: "orio-cacao-latte", name: "ORIO CaCao Latte", price: 25000, category: "sua-tuoi-latte", subGroup: "Oreo Latte · 25k", customType: "standard", desc: "Bánh Oreo giòn thơm kết hợp cacao và sữa tươi.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "orio-dau-latte", name: "ORIO Dâu Latte", price: 25000, category: "sua-tuoi-latte", subGroup: "Oreo Latte · 25k", customType: "standard", desc: "Latte dâu tây phủ vụn bánh Oreo béo bùi.", image: "./assets/sua-chua-soda.jpg" },
    { id: "orio-dao-latte", name: "ORIO Đào Latte", price: 25000, category: "sua-tuoi-latte", subGroup: "Oreo Latte · 25k", customType: "standard", badge: "Yêu thích", desc: "Vị đào thanh ngọt kết hợp Oreo socola độc đáo.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "orio-viet-quat-latte", name: "ORIO Việt Quất Latte", price: 25000, category: "sua-tuoi-latte", subGroup: "Oreo Latte · 25k", customType: "standard", desc: "Việt quất chua nhẹ hòa sữa tươi và Oreo.", image: "./assets/sua-chua-soda.jpg" },
    { id: "orio-vai-latte", name: "ORIO Vải Latte", price: 25000, category: "sua-tuoi-latte", subGroup: "Oreo Latte · 25k", customType: "standard", desc: "Vải thiều ngọt dịu đi cùng Oreo giòn tan.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },

    // --- 4. CÀ PHÊ SÀI GÒN & ĐỒ NÓNG ---
    { id: "ca-phe-den-sg", name: "Cà Phê Đen SG", price: 20000, category: "ca-phe-do-nong", subGroup: "Cà Phê Sài Gòn", customType: "coffee", desc: "Cà phê rang xay đậm vị chuẩn gu Sài Gòn.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "ca-phe-sua-sg", name: "Cà Phê Sữa SG", price: 20000, category: "ca-phe-do-nong", subGroup: "Cà Phê Sài Gòn", customType: "coffee", desc: "Cà phê phin đậm đà hòa sữa đặc béo thơm.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "bac-xiu", name: "Bạc Xỉu", price: 25000, category: "ca-phe-do-nong", subGroup: "Cà Phê Sài Gòn", customType: "coffee", desc: "Nhiều sữa ngọt béo thoảng hương cà phê dịu nhẹ.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "bac-xiu-kem-trung", name: "Bạc Xỉu Kem Trứng", price: 30000, category: "ca-phe-do-nong", subGroup: "Cà Phê Sài Gòn", customType: "coffee", featured: true, badge: "Đặc biệt", desc: "Bạc xỉu truyền thống nâng cấp với lớp kem trứng béo mịn thơm ngậy.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "bac-xiu-kem-muoi", name: "Bạc Xỉu Kem Muối", price: 30000, category: "ca-phe-do-nong", subGroup: "Cà Phê Sài Gòn", customType: "coffee", desc: "Hòa quyện vị cà phê sữa béo và kem muối mặn nhẹ.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },

    { id: "tra-lipton-nong", name: "Trà Lipton (Đồ Nóng)", price: 20000, category: "ca-phe-do-nong", subGroup: "Đồ Nóng (Không Đá)", customType: "hot", desc: "Trà Lipton ấm nóng thơm dịu, thư giãn.", image: "./assets/products/01_tra_dao.png" },
    { id: "tra-gung-nong", name: "Trà Gừng (Đồ Nóng)", price: 20000, category: "ca-phe-do-nong", subGroup: "Đồ Nóng (Không Đá)", customType: "hot", desc: "Trà gừng tươi ấm bụng, giải cảm dịu cổ.", image: "./assets/products/01_tra_dao.png" },
    { id: "cacao-nong", name: "Cacao Nóng", price: 20000, category: "ca-phe-do-nong", subGroup: "Đồ Nóng (Không Đá)", customType: "hot", desc: "Cacao nóng hổi thơm lừng vị socola nguyên chất.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },
    { id: "latte-nong", name: "Latte Nóng (Chọn Vị)", price: 20000, category: "ca-phe-do-nong", subGroup: "Đồ Nóng (Không Đá)", customType: "hotLatte", desc: "Sữa nóng béo mịn tùy chọn vị Dâu, Đào, Xoài hoặc Việt Quất.", image: "./assets/products/35_tra_sua_truyen_thong_2ly.png" },

    // --- 5. SODA ---
    { id: "soda-viet-quat", name: "Soda Việt Quất", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Soda gas mạnh mát lạnh hòa siro việt quất chua ngọt.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-dau", name: "Soda Dâu", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Soda dâu hồng rực, bọt gas sảng khoái.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-dao", name: "Soda Đào", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Soda sủi tăm kết hợp hương đào thơm dịu.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-bac-ha", name: "Soda Bạc Hà", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "The mát cực độ cho ngày nắng nóng.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-matcha", name: "Soda Matcha", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Sự kết hợp mới mẻ giữa matcha và soda có gas.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-xoai", name: "Soda Xoài", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Soda xoài vàng óng, vị chua ngọt mát lạnh.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-oi", name: "Soda Ổi", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Hương ổi hồng thơm nồng cùng gas soda mát rượi.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-blue", name: "Soda Blue", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", badge: "Bán chạy", desc: "Soda Blue Sky xanh biếc mát mắt, vị cam chanh sảng khoái.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-chanh-day", name: "Soda Chanh Dây", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Chanh dây tươi đánh tan cùng soda lạnh buốt.", image: "./assets/sua-chua-soda.jpg" },
    { id: "soda-luu", name: "Soda Lựu", price: 20000, category: "soda", subGroup: "Soda Giải Nhiệt · 20k", customType: "standard", desc: "Soda lựu đỏ ngọt thơm thanh mát.", image: "./assets/sua-chua-soda.jpg" },

    // --- 6. NƯỚC ÉP & SỮA CHUA ---
    { id: "ep-thom", name: "Nước Ép Thơm", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Tươi · 20k", customType: "juice", desc: "Thơm chín ép nguyên chất chua ngọt giải nhiệt.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-rau-ma", name: "Nước Ép Rau Má", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Tươi · 20k", customType: "juice", desc: "Rau má tươi xay ép thanh lọc cơ thể mát lành.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-coc", name: "Nước Ép Cóc", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Tươi · 20k", customType: "juice", desc: "Cóc non ép tươi chua giòn kích thích vị giác.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-dua-hau", name: "Nước Ép Dưa Hấu", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Tươi · 20k", customType: "juice", featured: true, badge: "Đặc sản Hấu Hấu", desc: "Dưa hấu đỏ ruột ngọt lịm ép tươi mỗi ly, giải nhiệt tức thì.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-cam", name: "Nước Ép Cam", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Tươi · 20k", customType: "juice", desc: "Cam vàng vắt tươi giàu vitamin C tăng đề kháng.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-chanh-day", name: "Nước Ép Chanh Dây", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Tươi · 20k", customType: "juice", desc: "Chanh dây tươi thơm lừng, chua ngọt dịu nhẹ.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-oi", name: "Nước Ép Ổi", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Tươi · 20k", customType: "juice", desc: "Ổi tươi ép nguyên chất giữ trọn hương vị tự nhiên.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-tao", name: "Nước Ép Táo", price: 25000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Cao Cấp · 25k", customType: "juice", desc: "Táo đỏ ép tươi ngọt thanh, dịu nhẹ.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-le", name: "Nước Ép Lê", price: 25000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Cao Cấp · 25k", customType: "juice", desc: "Lê tươi mọng nước, thanh mát cổ họng.", image: "./assets/nuoc-ep-dua-hau.jpg" },
    { id: "ep-dua-luoi", name: "Nước Ép Dưa Lưới", price: 25000, category: "nuoc-ep-sua-chua", subGroup: "Nước Ép Cao Cấp · 25k", customType: "juice", desc: "Dưa lưới ép nguyên chất thơm ngọt tự nhiên.", image: "./assets/nuoc-ep-dua-hau.jpg" },

    { id: "sc-viet-quat", name: "Sữa Chua Việt Quất", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", featured: true, badge: "Bán chạy", desc: "Sữa chua dẻo mịn lắc cùng mứt việt quất chua ngọt cực hợp vị.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-kiwi", name: "Sữa Chua Kiwi", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Sữa chua kết hợp kiwi xanh mát lạnh.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-dao", name: "Sữa Chua Đào", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Hương đào thơm dịu hòa sữa chua thanh nhẹ.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-dau", name: "Sữa Chua Dâu", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Sữa chua dâu tây ngọt dịu, màu hồng tươi tắn.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-vai", name: "Sữa Chua Vải", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Sữa chua vị vải thiều ngọt thanh dễ uống.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-nho", name: "Sữa Chua Nho", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Mứt nho quyện sữa chua mát mịn.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-xoai", name: "Sữa Chua Xoài", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Xoài chín thơm lừng kết hợp sữa chua sánh mịn.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-chanh-day", name: "Sữa Chua Chanh Dây", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Chua thơm chanh dây cân bằng độ béo nhẹ của sữa chua.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-dua-luoi", name: "Sữa Chua Dưa Lưới", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Sữa chua dưa lưới thanh mát giải nhiệt.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-oi", name: "Sữa Chua Ổi", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Vị ổi hồng mới lạ trên nền sữa chua mát lạnh.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-cam-nha-dam", name: "Sữa Chua Cam Nha Đam", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Cam tươi kèm hạt nha đam giòn sần sật tốt cho da.", image: "./assets/sua-chua-soda.jpg" },
    { id: "sc-luu", name: "Sữa Chua Lựu", price: 20000, category: "nuoc-ep-sua-chua", subGroup: "Sữa Chua Lắc · 20k/ly", customType: "yogurt", desc: "Sữa chua vị lựu đỏ ngọt thanh hấp dẫn.", image: "./assets/sua-chua-soda.jpg" },

    // --- 7. ĂN VẶT HẤU HẤU ---
    { id: "combo-chien-thap-cam", name: "Combo Chiên Thập Cẩm", price: 50000, category: "an-vat", subGroup: "Combo & Đồ Chiên Nóng", customType: "combo", unit: "phần", featured: true, badge: "Best Seller", desc: "Đầy đủ bò viên, cá viên, tôm viên, xúc xích, phô mai que chiên giòn nóng hổi (chọn phần 50k / 70k / 100k).", image: "./assets/an-vat-combo.jpg" },
    { id: "bo-ca-tom-vien-chien", name: "Bò, Cá, Tôm, Viên Chiên", price: 30000, category: "an-vat", subGroup: "Combo & Đồ Chiên Nóng", customType: "snack", unit: "phần", desc: "Phần thập cẩm 4 loại viên chiên vàng giòn kèm tương ớt tương cà.", image: "./assets/an-vat-combo.jpg" },
    { id: "lap-xuong-nuong-da", name: "Lạp Xưởng Nướng Đá", price: 30000, category: "an-vat", subGroup: "Combo & Đồ Chiên Nóng", customType: "snack", unit: "phần", desc: "Lạp xưởng nướng đá sỏi thơm nức, vỏ giòn bên trong mọng thịt.", image: "./assets/an-vat-combo.jpg" },
    { id: "xuc-xich-duc", name: "Xúc Xích Đức", price: 20000, category: "an-vat", subGroup: "Xiên Que · 20k / 2 Cây", customType: "snack", unit: "2 cây", desc: "Xúc xích Đức da giòn sần sật chiên nóng.", image: "./assets/an-vat-combo.jpg" },
    { id: "ho-lo", name: "Hồ Lô", price: 20000, category: "an-vat", subGroup: "Xiên Que · 20k / 2 Cây", customType: "snack", unit: "2 cây", desc: "Hồ lô nướng/chiên thơm lừng vị thịt nướng.", image: "./assets/an-vat-combo.jpg" },
    { id: "cha-ca-com", name: "Chả Cá Cốm", price: 20000, category: "an-vat", subGroup: "Xiên Que · 20k / 2 Cây", customType: "snack", unit: "2 cây", desc: "Chả cá bọc cốm xanh giòn rụm bên ngoài, dai mềm bên trong.", image: "./assets/an-vat-combo.jpg" },
    { id: "banh-bao-ngu-sac", name: "Bánh Bao Ngũ Sắc", price: 20000, category: "an-vat", subGroup: "Xiên Que · 20k / 2 Cây", customType: "snack", unit: "2 cây", desc: "Viên thả lẩu ngũ sắc nhân trứng cá thơm béo.", image: "./assets/an-vat-combo.jpg" },
    { id: "pho-mai-que", name: "Phô Mai Que", price: 20000, category: "an-vat", subGroup: "Xiên Que · 20k / 2 Cây", customType: "snack", unit: "2 cây", desc: "Phô mai kéo sợi béo ngậy bọc lớp bột chiên xù giòn tan.", image: "./assets/an-vat-combo.jpg" },
    { id: "hot-dog", name: "Hot Dog", price: 30000, category: "an-vat", subGroup: "Combo & Đồ Chiên Nóng", customType: "snack", unit: "2 cây", desc: "Hot dog Hàn Quốc vỏ giòn rụm xốt tương cà & mayonnaise.", image: "./assets/an-vat-combo.jpg" },
    { id: "ga-ran-khoai-tay-chien", name: "Gà Rán Khoai Tây Chiên", price: 35000, category: "an-vat", subGroup: "Combo & Đồ Chiên Nóng", customType: "snack", unit: "phần", desc: "Gà rán giòn rụm ăn kèm khoai tây chiên vàng ươm.", image: "./assets/an-vat-combo.jpg" },
    { id: "khoai-tay-chien", name: "Khoai Tây Chiên", price: 20000, category: "an-vat", subGroup: "Combo & Đồ Chiên Nóng", customType: "snack", unit: "phần", desc: "Khoai tây chiên giòn nóng lắc nhẹ gia vị.", image: "./assets/an-vat-combo.jpg" },

    { id: "banh-trang-muoi-cay", name: "Bánh Tráng Muối Cay", price: 10000, category: "an-vat", subGroup: "Bánh Tráng · 10k", customType: "snack", unit: "bịch", desc: "Bánh tráng dẻo trộn muối tôm cay nồng kích thích.", image: "./assets/an-vat-combo.jpg" },
    { id: "banh-trang-tac", name: "Bánh Tráng Tắc", price: 10000, category: "an-vat", subGroup: "Bánh Tráng · 10k", customType: "snack", unit: "bịch", desc: "Chua thơm mùi tắc tươi hòa quyện muối nhuyễn & hành phi.", image: "./assets/an-vat-combo.jpg" },
    { id: "banh-trang-cham-bo", name: "Bánh Tráng Chấm Bơ", price: 10000, category: "an-vat", subGroup: "Bánh Tráng · 10k", customType: "snack", unit: "bịch", badge: "Bán chạy", desc: "Bánh tráng dẻo chấm sốt bơ trứng béo ngậy muối tôm.", image: "./assets/an-vat-combo.jpg" },
    { id: "banh-trang-phomai", name: "Bánh Tráng Phô Mai", price: 10000, category: "an-vat", subGroup: "Bánh Tráng · 10k", customType: "snack", unit: "bịch", desc: "Lắc bột phô mai thơm béo mặn ngọt.", image: "./assets/an-vat-combo.jpg" },
    { id: "banh-trang-rong-bien", name: "Bánh Tráng Rong Biển", price: 10000, category: "an-vat", subGroup: "Bánh Tráng · 10k", customType: "snack", unit: "bịch", desc: "Bánh tráng giòn thơm vị rong biển sấy tỏi phi.", image: "./assets/an-vat-combo.jpg" }
  ]
};
