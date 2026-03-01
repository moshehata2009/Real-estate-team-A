// ============================================
// بيانات الموقع القابلة للتخصيص
// ============================================
const SITE_PHONE = "201111876947"; // الرقم الموحد (بدون صفر دولي)
const SITE_WHATSAPP = "201111876947";
const SITE_EMAIL = ""; // غير مستخدم الآن
const SITE_FACEBOOK = "https://facebook.com/aqarrak";
const SITE_TWITTER = "https://twitter.com/aqarrak";
const SITE_INSTAGRAM = "https://instagram.com/aqarrak";

// تحديث روابط التذييل إذا وجدت
document.addEventListener('DOMContentLoaded', function() {
    const socialLinks = document.querySelectorAll('.social-links a');
    // يمكن تحديثها يدوياً أو تركها كما هي
});

// بيانات العقارات (مصفوفة كائنات) - جميعها تستخدم الرقم الموحد
const properties = [
    {
        id: 1,
        title: 'شقة فاخرة في وسط المدينة',
        type: 'شقة',
        purpose: 'للبيع',
        price: 2500000,
        location: 'الرياض، حي المربع',
        image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&auto=format&fit=crop',
        bedrooms: 3,
        bathrooms: 2,
        area: 180,
        description: 'شقة حديثة مع إطلالة رائعة، قريبة من جميع الخدمات، تتكون من 3 غرف نوم وصالة واسعة ومطبخ مجهز.'
        // تم إزالة agentPhone و agentEmail - سيتم استخدام الرقم الموحد
    },
    {
        id: 2,
        title: 'فيلا مستقلة مع حديقة',
        type: 'فيلا',
        purpose: 'للبيع',
        price: 5500000,
        location: 'جدة، حي الشاطئ',
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&auto=format&fit=crop',
        bedrooms: 5,
        bathrooms: 4,
        area: 400,
        description: 'فيلا فاخرة على البحر، مسبح خاص، حديقة كبيرة، غرفة خادمة، مجلس رجال.'
    },
    {
        id: 3,
        title: 'منزل للإيجار الشهري',
        type: 'منزل',
        purpose: 'للإيجار',
        price: 5000,
        location: 'الدمام، حي الحمراء',
        image: 'https://images.unsplash.com/photo-1583608205773-bfd35f0d9f83?w=500&auto=format&fit=crop',
        bedrooms: 4,
        bathrooms: 3,
        area: 250,
        description: 'منزل عائلي مؤثث بالكامل، متوفر مواقف سيارات، قريب من المدارس.'
    },
    {
        id: 4,
        title: 'متجر تجاري للإيجار',
        type: 'متجر',
        purpose: 'للإيجار',
        price: 8000,
        location: 'الخبر، شارع الظهران',
        image: 'https://images.unsplash.com/photo-1604719313366-b8b9b2b1f5c1?w=500&auto=format&fit=crop',
        bedrooms: 0,
        bathrooms: 1,
        area: 80,
        description: 'متجر مميز على شارع رئيسي، واجهة زجاجية، مناسب لجميع الأنشطة.'
    },
    {
        id: 5,
        title: 'شقة صغيرة للطلاب',
        type: 'شقة',
        purpose: 'للإيجار',
        price: 2500,
        location: 'الرياض، حي النفل',
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&auto=format&fit=crop',
        bedrooms: 2,
        bathrooms: 1,
        area: 90,
        description: 'شقة مفروشة قريبة من الجامعات والمواصلات.'
    },
    {
        id: 6,
        title: 'فيلا فاخرة مع مسبح',
        type: 'فيلا',
        purpose: 'للبيع',
        price: 7200000,
        location: 'الرياض، حي القيروان',
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=500&auto=format&fit=crop',
        bedrooms: 6,
        bathrooms: 5,
        area: 550,
        description: 'فيلا دورين، تصميم عصري، مسبح كبير، صالة رياضية.'
    }
];

// عناصر مشتركة (سيتم استخدامها في الصفحات التي تحتوي على هذه العناصر)
let modal, closeModal, modalTitle, modalBody, contactPopup, closePopup, contactOptions;

// دالة تهيئة النوافذ المنبثقة (يتم استدعاؤها عند تحميل الصفحة إذا كانت العناصر موجودة)
function initModals() {
    modal = document.getElementById('propertyModal');
    closeModal = document.getElementById('closeModal');
    modalTitle = document.getElementById('modalTitle');
    modalBody = document.getElementById('modalBody');
    contactPopup = document.getElementById('contactPopup');
    closePopup = document.getElementById('closePopup');
    contactOptions = document.getElementById('contactOptions');

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    if (closePopup) {
        closePopup.addEventListener('click', () => {
            contactPopup.classList.remove('active');
        });
    }
}

// دالة عرض العقارات في شبكة
function displayProperties(propertiesArray, gridId = 'propertiesGrid') {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    grid.innerHTML = '';
    if (propertiesArray.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center;">لا توجد عقارات تطابق بحثك</p>';
        return;
    }
    propertiesArray.forEach(prop => {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.dataset.id = prop.id;
        card.innerHTML = `
            <div class="card-img" style="background-image: url('${prop.image}');">
                <span class="card-badge">${prop.purpose}</span>
            </div>
            <div class="card-content">
                <h4>${prop.title}</h4>
                <div class="card-price">${prop.price.toLocaleString()} ${prop.purpose === 'للبيع' ? 'ريال' : 'ريال/شهري'}</div>
                <div class="card-location"><i class="fas fa-map-marker-alt"></i> ${prop.location}</div>
                <div class="card-details">
                    ${prop.bedrooms ? `<span><i class="fas fa-bed"></i> ${prop.bedrooms}</span>` : ''}
                    ${prop.bathrooms ? `<span><i class="fas fa-bath"></i> ${prop.bathrooms}</span>` : ''}
                    <span><i class="fas fa-vector-square"></i> ${prop.area} م²</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openModal(prop));
        grid.appendChild(card);
    });
}

// دالة فتح نافذة التفاصيل
function openModal(prop) {
    if (!modal || !modalTitle || !modalBody) return;

    modalTitle.textContent = prop.title;
    modalBody.innerHTML = `
        <img src="${prop.image}" alt="${prop.title}">
        <div class="modal-price">${prop.price.toLocaleString()} ${prop.purpose === 'للبيع' ? 'ريال' : 'ريال/شهري'}</div>
        <div class="modal-address"><i class="fas fa-map-marker-alt"></i> ${prop.location}</div>
        <p class="modal-description">${prop.description}</p>
        <p><strong>النوع:</strong> ${prop.type} | <strong>الغرض:</strong> ${prop.purpose}</p>
        <p><strong>المساحة:</strong> ${prop.area} م² | <strong>غرف النوم:</strong> ${prop.bedrooms || 0} | <strong>الحمامات:</strong> ${prop.bathrooms || 0}</p>
        <button class="contact-agent" id="showContactBtn"><i class="fas fa-phone-alt"></i> التواصل مع المسوق</button>
    `;
    modal.style.display = 'flex';

    document.getElementById('showContactBtn').addEventListener('click', () => {
        showContactPopup(prop);
    });
}

// دالة عرض نافذة التواصل (معدلة: فقط واتساب ورسالة نصية بنفس الرقم)
function showContactPopup(prop) {
    if (!contactOptions || !contactPopup) return;

    const phone = SITE_PHONE; // الرقم الموحد
    const message = `مرحباً، أود الاستفسار عن العقار: ${prop.title}`;

    contactOptions.innerHTML = `
        <a href="https://wa.me/${phone}?text=${encodeURIComponent(message)}" target="_blank" class="contact-option">
            <i class="fab fa-whatsapp"></i>
            <span>واتساب: ${phone}</span>
        </a>
        <a href="sms:${phone}?body=${encodeURIComponent(message)}" class="contact-option">
            <i class="fas fa-comment"></i>
            <span>رسالة نصية: ${phone}</span>
        </a>
    `;
    contactPopup.classList.add('active');
}

// دوال الفلترة والترتيب (يمكن استخدامها في أي صفحة)
function filterProperties(propertiesArray, filters) {
    return propertiesArray.filter(prop => {
        let matches = true;
        if (filters.keyword) {
            const keyword = filters.keyword.toLowerCase();
            matches = matches && (prop.title.toLowerCase().includes(keyword) || prop.location.toLowerCase().includes(keyword));
        }
        if (filters.type) {
            matches = matches && prop.type === filters.type;
        }
        if (filters.purpose) {
            matches = matches && prop.purpose === filters.purpose;
        }
        if (filters.maxPrice) {
            matches = matches && prop.price <= filters.maxPrice * 1000000;
        }
        return matches;
    });
}

function sortProperties(propertiesArray, sortBy) {
    if (sortBy === 'priceAsc') {
        return [...propertiesArray].sort((a,b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
        return [...propertiesArray].sort((a,b) => b.price - a.price);
    }
    return propertiesArray;
}

// تهيئة الصفحة بناءً على عنوانها
document.addEventListener('DOMContentLoaded', function() {
    initModals();

    // تحديث الرابط النشط في شريط التنقل
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // إذا كنا في الصفحة الرئيسية أو صفحة العقارات
    if (document.getElementById('propertiesGrid')) {
        // تحديد العقارات الأولية (كلها للصفحة الرئيسية، أو مصفاة حسب الصفحة)
        let initialProperties = properties;

        // إذا كانت الصفحة هي sell.html
        if (currentPage === 'sell.html') {
            initialProperties = properties.filter(p => p.purpose === 'للبيع');
        }
        // إذا كانت الصفحة هي rent.html
        else if (currentPage === 'rent.html') {
            initialProperties = properties.filter(p => p.purpose === 'للإيجار');
        }

        displayProperties(initialProperties);

        // ربط أحداث البحث والتصفية
        const searchBtn = document.getElementById('searchBtn');
        const searchKeyword = document.getElementById('searchKeyword');
        const typeFilter = document.getElementById('typeFilter');
        const purposeFilter = document.getElementById('purposeFilter');
        const maxPrice = document.getElementById('maxPrice');
        const sortBy = document.getElementById('sortBy');

        if (searchBtn) {
            const applyFilters = () => {
                let filtered = properties;
                // تطبيق فلاتر البحث
                filtered = filterProperties(filtered, {
                    keyword: searchKeyword?.value,
                    type: typeFilter?.value,
                    purpose: purposeFilter?.value,
                    maxPrice: maxPrice?.value
                });
                // تطبيق الترتيب
                filtered = sortProperties(filtered, sortBy?.value);
                displayProperties(filtered);
            };

            searchBtn.addEventListener('click', applyFilters);
            if (typeFilter) typeFilter.addEventListener('change', applyFilters);
            if (purposeFilter) purposeFilter.addEventListener('change', applyFilters);
            if (maxPrice) maxPrice.addEventListener('input', applyFilters);
            if (sortBy) sortBy.addEventListener('change', applyFilters);
            if (searchKeyword) searchKeyword.addEventListener('keyup', applyFilters);
        }
    }
});