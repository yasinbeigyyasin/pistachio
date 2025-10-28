// Articles Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Articles Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const articleCards = document.querySelectorAll('.article-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            articleCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category').includes(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Load More Articles
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        let currentArticles = 6;
        
        loadMoreBtn.addEventListener('click', () => {
            // In a real application, this would fetch more articles from a server
            loadMoreBtn.textContent = 'در حال بارگذاری...';
            loadMoreBtn.disabled = true;
            
            setTimeout(() => {
                loadMoreBtn.textContent = 'مقالات بیشتر';
                loadMoreBtn.disabled = false;
                // Simulate adding more articles
                simulateLoadMore();
            }, 1500);
        });
    }

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (validateEmail(email)) {
                // Simulate API call
                showNewsletterSuccess();
                emailInput.value = '';
            } else {
                showNewsletterError();
            }
        });
    }

    // Reading Progress Bar for Single Articles
    const articleBody = document.querySelector('.article-body');
    if (articleBody) {
        createReadingProgressBar();
    }
});

// Simulate loading more articles
function simulateLoadMore() {
    const articlesGrid = document.querySelector('.articles-grid');
    const message = document.createElement('div');
    message.className = 'load-more-message';
    message.innerHTML = `
        <p style="text-align: center; color: var(--text-secondary); margin: 20px 0;">
            در حالت واقعی، مقالات بیشتری از سرور بارگذاری می‌شوند.
        </p>
    `;
    articlesGrid.appendChild(message);
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show newsletter success message
function showNewsletterSuccess() {
    const existingMessage = document.querySelector('.newsletter-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const message = document.createElement('div');
    message.className = 'newsletter-message';
    message.innerHTML = `
        <div style="background: var(--primary); color: white; padding: 15px; border-radius: 10px; margin-top: 15px; text-align: center;">
            <i class="fas fa-check-circle"></i>
            ایمیل شما با موفقیت در خبرنامه ثبت شد!
        </div>
    `;
    
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Show newsletter error message
function showNewsletterError() {
    const existingMessage = document.querySelector('.newsletter-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const message = document.createElement('div');
    message.className = 'newsletter-message';
    message.innerHTML = `
        <div style="background: #f44336; color: white; padding: 15px; border-radius: 10px; margin-top: 15px; text-align: center;">
            <i class="fas fa-exclamation-circle"></i>
            لطفاً یک ایمیل معتبر وارد کنید.
        </div>
    `;
    
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Create reading progress bar for single articles
function createReadingProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress-bar';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        right: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(to left, var(--primary), var(--accent));
        z-index: 9999;
        transition: width 0.1s;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const articleBody = document.querySelector('.article-body');
        if (!articleBody) return;
        
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    });
}

// Share article functionality
function shareArticle(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).then(() => {
            console.log('مقاله با موفقیت به اشتراک گذاشته شد');
        }).catch(console.error);
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Add to reading list
function addToReadingList(articleId, articleTitle) {
    let readingList = JSON.parse(localStorage.getItem('readingList') || '[]');
    
    if (!readingList.find(item => item.id === articleId)) {
        readingList.push({
            id: articleId,
            title: articleTitle,
            addedAt: new Date().toISOString()
        });
        
        localStorage.setItem('readingList', JSON.stringify(readingList));
        showToast('مقاله به لیست خواندن اضافه شد');
    } else {
        showToast('این مقاله قبلاً اضافه شده است');
    }
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: var(--primary);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(-100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(-100%); opacity: 0; }
    }
    
    .load-more-message {
        grid-column: 1 / -1;
        text-align: center;
        padding: 40px;
        color: var(--text-secondary);
    }
`;
document.head.appendChild(style);