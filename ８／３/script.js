// 輪播功能
document.addEventListener('DOMContentLoaded', function() {
    // 輪播相關元素
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    // 顯示指定幻燈片
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    // 下一張幻燈片
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // 上一張幻燈片
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // 綁定按鈕事件
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }

    // 綁定指示點事件
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index));
    });

    // 自動輪播
    setInterval(nextSlide, 5000);

    // 鍵盤控制
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
});

// 導航欄互動功能
document.addEventListener('DOMContentLoaded', function() {
    // 漢堡選單切換
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        // 點擊事件
        hamburger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // 觸摸事件（移動設備）
        hamburger.addEventListener('touchstart', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // 點擊選單項目時關閉選單
        const menuItems = navMenu.querySelectorAll('a');
        menuItems.forEach(item => {
            item.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // 點擊選單外部時關閉選單
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // 平滑滾動到錨點
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // 考慮固定導航欄高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // 關閉漢堡選單（如果開啟）
                if (navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });
    
    // 導航欄滾動效果
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // 向下滾動
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // 向上滾動
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // 設置當前頁面的導航項目為選中狀態
    function setCurrentPageActive() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navItems = document.querySelectorAll('.nav-menu a');
        
        navItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            
            // 檢查是否為當前頁面
            if (href === currentPage || 
                (currentPage === 'index.html' && href === 'index.html') ||
                (currentPage === 'about.html' && href === 'about.html') ||
                (currentPage === 'news.html' && href === 'news.html') ||
                (currentPage === 'work.html' && href === 'work.html') ||
                (currentPage === 'wetland.html' && href === 'wetland.html') ||
                (currentPage === 'support.html' && href === 'support.html')) {
                item.classList.add('active');
            }
        });
    }
    
    // 頁面載入時設置當前頁面為選中狀態
    setCurrentPageActive();
    
    // 滾動時保持當前頁面的選中狀態（僅在首頁有效）
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', function() {
        // 只在首頁進行滾動高亮
        if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
        let current = '';
        const scrollPosition = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
                const href = item.getAttribute('href');
                // 只處理頁內錨點連結
                if (href.startsWith('#')) {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
                    }
            }
        });
        }
    });
    
    // 表單提交處理
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 獲取表單數據
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // 顯示提交成功訊息
            showNotification('訊息已成功送出！', 'success');
            
            // 清空表單
            this.reset();
        });
    });
    
    // 按鈕點擊效果
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 創建漣漪效果
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // 圖片廊項目點擊事件
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('.gallery-overlay h4').textContent;
            showNotification(`查看圖片：${title}`, 'info');
        });
    });
    
    // 特色卡片動畫
    const features = document.querySelectorAll('.feature, .intro-feature');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    features.forEach(feature => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(30px)';
        feature.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(feature);
    });
    
    // 保育卡片動畫
    const conservationCards = document.querySelectorAll('.conservation-card');
    conservationCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        const cardObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        cardObserver.observe(card);
    });
    
    // 鳥類動畫增強
    const birdAnimation = document.querySelector('.slide-image i');
    if (birdAnimation) {
        birdAnimation.addEventListener('mouseenter', function() {
            this.style.animation = 'float 1s ease-in-out infinite';
        });
        
        birdAnimation.addEventListener('mouseleave', function() {
            this.style.animation = 'float 3s ease-in-out infinite';
        });
    }
    
    // 頁腳社交媒體連結
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split(' ')[1];
            showNotification(`即將前往 ${getPlatformName(platform)}`, 'info');
        });
    });
});

// 通知系統
function showNotification(message, type = 'info') {
    // 移除現有通知
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 創建新通知
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // 添加樣式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--morandi-blue-2);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // 添加通知內容樣式
    const notificationContent = notification.querySelector('.notification-content');
    notificationContent.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
    `;
    
    // 添加關閉按鈕樣式
    const closeButton = notification.querySelector('.notification-close');
    closeButton.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;
    
    // 根據類型設置顏色
    if (type === 'success') {
        notification.style.background = '#4CAF50';
    } else if (type === 'error') {
        notification.style.background = '#f44336';
    } else if (type === 'warning') {
        notification.style.background = '#ff9800';
    }
    
    document.body.appendChild(notification);
    
    // 顯示動畫
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 關閉按鈕事件
    closeButton.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // 自動關閉
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// 獲取平台名稱
function getPlatformName(className) {
    const platformMap = {
        'fa-facebook': 'Facebook',
        'fa-instagram': 'Instagram',
        'fa-youtube': 'YouTube',
        'fa-twitter': 'Twitter',
        'fa-linkedin': 'LinkedIn'
    };
    
    return platformMap[className] || '社交媒體';
}

// 添加漣漪效果樣式
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    button {
        position: relative;
        overflow: hidden;
    }
    
    .nav-menu a.active {
        color: var(--morandi-blue-2) !important;
    }
    
    .nav-menu a.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// 頁面載入動畫
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 滾動進度條
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: var(--morandi-blue-2);
    z-index: 10001;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
}); 

// 最新消息卡片橫向滑動功能
window.addEventListener('DOMContentLoaded', function() {
    const scrollContainer = document.querySelector('.news-cards-scroll');
    const btnLeft = document.querySelector('.news-scroll-btn.left');
    const btnRight = document.querySelector('.news-scroll-btn.right');
    if (scrollContainer && btnLeft && btnRight) {
        btnLeft.addEventListener('click', function() {
            scrollContainer.scrollBy({ left: -320, behavior: 'smooth' });
        });
        btnRight.addEventListener('click', function() {
            scrollContainer.scrollBy({ left: 320, behavior: 'smooth' });
        });
    }
}); 

// 動態載入最新消息（極簡表格列表）
fetch('news.json')
  .then(res => res.json())
  .then(newsArr => {
    const list = document.querySelector('.news-list-minimal');
    if (!list) return;
    list.innerHTML = '';
    newsArr.slice(0, 6).forEach(item => {
      const row = document.createElement('div');
      row.className = 'news-table-row';
      row.innerHTML = `
        <a href="${item.link}" class="news-table-title">${item.title || ''}</a>
        <span class="news-table-date">${item.date || ''}</span>
      `;
      list.appendChild(row);
    });
  }); 

    // 月曆功能
    document.addEventListener('DOMContentLoaded', function() {
        const prevMonthBtn = document.getElementById('prevMonthBtn');
        const nextMonthBtn = document.getElementById('nextMonthBtn');
        const currentMonthEl = document.getElementById('currentMonthEl');
        const calendarDaysEl = document.getElementById('calendarDaysEl');
    
    // 初始化月曆
    console.log('初始化月曆...');
    console.log('prevMonthBtn:', prevMonthBtn);
    console.log('nextMonthBtn:', nextMonthBtn);
    console.log('currentMonthEl:', currentMonthEl);
    console.log('calendarDaysEl:', calendarDaysEl);
    
    // 測試月曆容器是否存在
    const calendarContainer = document.querySelector('.monthly-calendar');
    console.log('calendarContainer:', calendarContainer);
    
    if (prevMonthBtn && nextMonthBtn && currentMonthEl && calendarDaysEl) {
        let currentDate = new Date(2025, 0, 1); // 2025年1月
        
        // 月份名稱
        const monthNames = [
            '1月', '2月', '3月', '4月', '5月', '6月',
            '7月', '8月', '9月', '10月', '11月', '12月'
        ];
        
        // 台灣大小月天數（農曆）
        const taiwanMonthDays = {
            1: 31,   // 1月
            2: 28,   // 2月（平年）
            3: 31,   // 3月
            4: 30,   // 4月
            5: 31,   // 5月
            6: 30,   // 6月
            7: 31,   // 7月
            8: 31,   // 8月
            9: 30,   // 9月
            10: 31,  // 10月
            11: 30,  // 11月
            12: 31   // 12月
        };
        
        // 檢查是否為閏年
        function isLeapYear(year) {
            return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
        }
        
        // 獲取月份天數
        function getDaysInMonth(year, month) {
            if (month === 2) {
                return isLeapYear(year) ? 29 : 28;
            }
            return taiwanMonthDays[month + 1];
        }
        
        // 獲取月份第一天是星期幾
        function getFirstDayOfMonth(year, month) {
            return new Date(year, month, 1).getDay();
        }
        
        // 生成月曆HTML
        function generateCalendarHTML(year, month) {
            const daysInMonth = getDaysInMonth(year, month);
            const firstDayOfMonth = getFirstDayOfMonth(year, month);
            
            let html = '';
            
            // 上個月的日期
            const prevMonth = month === 0 ? 11 : month - 1;
            const prevYear = month === 0 ? year - 1 : year;
            const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);
            
            for (let i = firstDayOfMonth - 1; i >= 0; i--) {
                const day = daysInPrevMonth - i;
                html += `<div class="calendar-day prev-month"><div class="date-number">${day}</div></div>`;
            }
            
            // 當月的日期
            for (let day = 1; day <= daysInMonth; day++) {
                let className = 'calendar-day current-month';
                
                // 檢查是否有活動並分配不同類型
                let eventContent = '';
                if (month === 0 && (day === 18 || day === 19)) { // 1月18-19日 - 黑面琵鷺全球普查
                    className += ' has-event global-census-event';
                    eventContent = '<div class="event-title">黑面琵鷺全球普查</div><div class="event-time">全天</div>';
                } else if (month === 1 && day === 15) { // 2月15日 - 七股地區長期鳥類調查
                    className += ' has-event qigu-survey-event';
                    eventContent = '<div class="event-title">七股地區長期鳥類調查</div><div class="event-time">06:00-10:00</div>';
                } else if (month === 2 && day === 20) { // 3月20日 - 台南地區黑面琵鷺聯合普查
                    className += ' has-event tainan-census-event';
                    eventContent = '<div class="event-title">台南地區黑面琵鷺聯合普查</div><div class="event-time">07:00-11:00</div>';
                } else if (month === 3 && day === 22) { // 4月22日 - 台南地區三寶普查
                    className += ' has-event sanbao-census-event';
                    eventContent = '<div class="event-title">台南地區三寶普查</div><div class="event-time">08:00-12:00</div>';
                } else if (month === 4 && day === 10) { // 5月10日 - 腳環與棲地調查
                    className += ' has-event ring-habitat-event';
                    eventContent = '<div class="event-title">腳環與棲地調查</div><div class="event-time">09:00-15:00</div>';
                }
                
                if (eventContent) {
                    html += `<div class="${className}"><div class="date-number">${day}</div><div class="event-content">${eventContent}</div></div>`;
                } else {
                    html += `<div class="${className}"><div class="date-number">${day}</div></div>`;
                }
            }
            
            // 下個月的日期
            const nextMonth = month === 11 ? 0 : month + 1;
            const nextYear = month === 11 ? year + 1 : year;
            const remainingDays = 42 - (firstDayOfMonth + daysInMonth); // 保持6行
            
            for (let day = 1; day <= remainingDays; day++) {
                html += `<div class="calendar-day next-month"><div class="date-number">${day}</div></div>`;
            }
            
            return html;
        }
        
        // 更新月曆顯示
        function updateCalendar() {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            
            // 更新月份標題
            currentMonthEl.textContent = `${year}年${monthNames[month]}`;
            
            // 更新日曆網格
            calendarDaysEl.innerHTML = generateCalendarHTML(year, month);
            
            // 更新活動摘要
            updateEventSummary(year, month);
            
            // 重新綁定日期點擊事件
            bindCalendarDayEvents();
        }
        
        // 綁定日期點擊事件
        function bindCalendarDayEvents() {
            const calendarDays = document.querySelectorAll('.calendar-day');
            calendarDays.forEach(day => {
                day.addEventListener('click', function() {
                    // 移除其他日期的選中狀態
                    calendarDays.forEach(d => d.classList.remove('selected'));
                    // 添加當前日期的選中狀態
                    this.classList.add('selected');
                    
                    // 顯示選中日期
                    const dateNumberEl = this.querySelector('.date-number');
                    const selectedDay = dateNumberEl ? dateNumberEl.textContent : this.textContent;
                    const year = currentDate.getFullYear();
                    const month = currentDate.getMonth() + 1;
                    console.log(`選中日期: ${year}年${month}月${selectedDay}日`);
                    
                    // 這裡可以添加顯示當日活動詳情的邏輯
                    showEventDetails(year, month, selectedDay);
                });
            });
        }
        
        // 更新活動摘要
        function updateEventSummary(year, month) {
            const monthEvents = {
                0: [ // 1月
                    { day: '18-19', event: '黑面琵鷺全球同步普查' }
                ],
                1: [ // 2月
                    { day: '15', event: '濕地生態導覽活動' }
                ],
                2: [ // 3月
                    { day: '20', event: '春季鳥類調查' }
                ],
                3: [ // 4月
                    { day: '22', event: '世界地球日活動' }
                ],
                4: [ // 5月
                    { day: '10', event: '志工培訓課程' }
                ]
            };
            
            const events = monthEvents[month] || [];
            const eventSummaryEl = document.querySelector('.calendar-events-summary .event-summary');
            
            if (eventSummaryEl && events.length > 0) {
                let html = '';
                events.forEach(event => {
                    html += `
                        <div class="event-summary">
                            <div class="event-dot"></div>
                            <span>${month + 1}月${event.day}日：${event.event}</span>
                        </div>
                    `;
                });
                eventSummaryEl.parentElement.innerHTML = `
                    <h4>本月活動</h4>
                    ${html}
                `;
            } else if (eventSummaryEl) {
                eventSummaryEl.parentElement.innerHTML = `
                    <h4>本月活動</h4>
                    <div class="event-summary">
                        <span>本月暫無安排活動</span>
                    </div>
                `;
            }
        }
        
        // 顯示活動詳情
        function showEventDetails(year, month, day) {
            const events = {
                '2025-1-18': {
                    title: '黑面琵鷺全球同步普查',
                    time: '全天',
                    description: '參與全球普查工作，記錄台灣黑面琵鷺數量與分布狀況。今年全球普查突破7,081隻，台灣記錄4,169隻，佔全球58.9%。'
                },
                '2025-1-19': {
                    title: '黑面琵鷺全球同步普查',
                    time: '全天',
                    description: '參與全球普查工作，記錄台灣黑面琵鷺數量與分布狀況。今年全球普查突破7,081隻，台灣記錄4,169隻，佔全球58.9%。'
                },
                '2025-2-15': {
                    title: '濕地生態導覽活動',
                    time: '09:00-12:00',
                    description: '帶領民眾認識濕地生態與黑面琵鷺棲地，透過專業導覽讓參與者深入了解濕地保育的重要性。'
                },
                '2025-3-20': {
                    title: '春季鳥類調查',
                    time: '06:00-10:00',
                    description: '記錄春季候鳥遷徙與繁殖狀況，邀請志工參與調查工作，為鳥類保育提供重要數據。'
                },
                '2025-4-22': {
                    title: '世界地球日活動',
                    time: '14:00-17:00',
                    description: '響應世界地球日，舉辦濕地保護宣導活動，提升大眾對環境保護的認知與參與。'
                },
                '2025-5-10': {
                    title: '志工培訓課程',
                    time: '09:00-16:00',
                    description: '新志工培訓課程，學習鳥類識別與調查技巧，為保育工作培養專業人才。'
                }
            };
            
            const eventKey = `${year}-${month}-${day}`;
            const event = events[eventKey];
            const eventDetailsEl = document.getElementById('eventDetails');
            
            if (event && eventDetailsEl) {
                const contentEl = eventDetailsEl.querySelector('.event-details-content');
                contentEl.innerHTML = `
                    <div class="event-title">${event.title}</div>
                    <div class="event-time"><i class="fas fa-clock"></i> ${event.time}</div>
                    <div class="event-description">${event.description}</div>
                `;
            } else if (eventDetailsEl) {
                const contentEl = eventDetailsEl.querySelector('.event-details-content');
                contentEl.innerHTML = `<p>${year}年${month}月${day}日沒有安排活動</p>`;
            }
        }
        
        // 上個月
        prevMonthBtn.addEventListener('click', function() {
            currentDate.setMonth(currentDate.getMonth() - 1);
            updateCalendar();
        });
        
        // 下個月
        nextMonthBtn.addEventListener('click', function() {
            currentDate.setMonth(currentDate.getMonth() + 1);
            updateCalendar();
        });
        
        // 初始化
        console.log('開始初始化月曆...');
        updateCalendar();
        console.log('月曆初始化完成！');
    } else {
        console.error('月曆元素未找到！');
        console.log('prevMonthBtn:', prevMonthBtn);
        console.log('nextMonthBtn:', nextMonthBtn);
        console.log('currentMonthEl:', currentMonthEl);
        console.log('calendarDaysEl:', calendarDaysEl);
    }
    });

// 新聞過濾功能
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const newsCards = document.querySelectorAll('.news-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按鈕的active類
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // 添加當前按鈕的active類
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter');

            newsCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});

// 添加淡入動畫
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInStyle);

// 現代化新聞功能
document.addEventListener('DOMContentLoaded', function() {

    

    

    
    // 新聞卡片點擊效果
    newsCards.forEach(card => {
        card.addEventListener('click', function(e) {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    

});

// 添加 CSS 動畫
const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .news-modern-card {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .news-modern-card:nth-child(1) { animation-delay: 0.1s; }
    .news-modern-card:nth-child(2) { animation-delay: 0.2s; }
    .news-modern-card:nth-child(3) { animation-delay: 0.3s; }
    .news-modern-card:nth-child(4) { animation-delay: 0.4s; }
    .news-modern-card:nth-child(5) { animation-delay: 0.5s; }
    .news-modern-card:nth-child(6) { animation-delay: 0.6s; }
`;
document.head.appendChild(fadeInUpStyle);

// 新聞圖片輪播功能
document.addEventListener('DOMContentLoaded', function() {
    const carousels = document.querySelectorAll('.news-image-carousel');
    
    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const dots = carousel.querySelectorAll('.carousel-dots .dot');
        const prevBtn = carousel.querySelector('.prev-btn');
        const nextBtn = carousel.querySelector('.next-btn');
        const progressBar = carousel.querySelector('.carousel-progress-bar');
        
        let currentSlide = 0;
        let autoPlayInterval;
        const slideDuration = 5000; // 5秒
        
        function showSlide(index) {
            // 隱藏所有幻燈片
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            // 顯示當前幻燈片
            slides[index].classList.add('active');
            dots[index].classList.add('active');
            
            // 重置進度條
            if (progressBar) {
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = '100%';
                }, 100);
            }
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }
        
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, slideDuration);
        }
        
        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
            }
        }
        
        // 點擊指示點切換幻燈片
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
                stopAutoPlay();
                startAutoPlay();
            });
        });
        
        // 點擊按鈕切換幻燈片
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                stopAutoPlay();
                startAutoPlay();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                stopAutoPlay();
                startAutoPlay();
            });
        }
        
        // 滑鼠懸停時暫停自動播放
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
        
        // 觸摸設備暫停自動播放
        carousel.addEventListener('touchstart', stopAutoPlay);
        carousel.addEventListener('touchend', startAutoPlay);
        
        // 開始自動播放
        startAutoPlay();
        
        // 初始化進度條
        if (progressBar) {
            progressBar.style.width = '100%';
        }
    });
});