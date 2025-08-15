// src/pages/AnaSayfa.js
import React, { useState, useEffect } from 'react';
import '../App.css';

function AnaSayfa() {
    const [animatedNumbers, setAnimatedNumbers] = useState({
        users: 0,
        transactions: 0,
        savings: 0,
        rating: 0
    });

    const features = [
        {
            icon: "📊",
            title: "Detaylı Analiz",
            description: "Harcamalarınızı kategorilere göre analiz edin ve tasarruf fırsatlarını keşfedin."
        },
        {
            icon: "💰",
            title: "Gelir Takibi",
            description: "Sadece harcamaları değil, gelirlerinizi de takip ederek net durumunuzu görün."
        },
        {
            icon: "📱",
            title: "Mobil Uyumlu",
            description: "Her cihazda mükemmel çalışan responsive tasarım ile her yerden erişim."
        },
        {
            icon: "🔒",
            title: "Güvenli",
            description: "Verileriniz güvenle saklanır ve sadece siz erişebilirsiniz."
        }
    ];

    const reviews = [
        {
            name: "Ahmet Yılmaz",
            role: "Mühendis",
            comment: "Bu uygulama sayesinde aylık harcamalarımı %30 azalttım! Çok kullanışlı.",
            avatar: "👨‍💼",
            rating: 5
        },
        {
            name: "Ayşe Demir",
            role: "Öğretmen",
            comment: "Kategorilere göre harcama takibi yapmak çok kolay. Artık bütçemi daha iyi yönetiyorum.",
            avatar: "👩‍🏫",
            rating: 5
        },
        {
            name: "Mehmet Kaya",
            role: "Öğrenci",
            comment: "Öğrenci bütçesi için mükemmel! Gelir-gider dengesini çok iyi kuruyorum.",
            avatar: "👨‍🎓",
            rating: 5
        }
    ];

    useEffect(() => {
        animateNumbers();
    }, []);

    const animateNumbers = () => {
        const targetNumbers = { users: 15000, transactions: 500000, savings: 2500000, rating: 4.9 };
        
        Object.keys(targetNumbers).forEach(key => {
            let current = 0;
            const target = targetNumbers[key];
            const increment = target / 100;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                setAnimatedNumbers(prev => ({ ...prev, [key]: Number(current.toFixed(1)) }));
            }, 20);
        });
    };

    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        💰 <span className="gradient-text">Finansal Özgürlüğün</span> Anahtarı
                    </h1>
                    <p className="hero-subtitle">
                        Harcamalarınızı akıllıca takip edin, tasarruf edin ve hedeflerinize ulaşın. 
                        Modern teknoloji ile finansal kontrolü elinize alın.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn-primary" onClick={() => window.location.href = '/harcama-ekle'}>
                            🚀 Hemen Başla
                        </button>
                        <button className="btn-secondary" onClick={() => window.location.href = '/about'}>
                            📖 Daha Fazla Bilgi
                        </button>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="floating-card card-1">
                        <span>💰</span>
                        <p>Gelir Takibi</p>
                    </div>
                    <div className="floating-card card-2">
                        <span>💸</span>
                        <p>Harcama Analizi</p>
                    </div>
                    <div className="floating-card card-3">
                        <span>📊</span>
                        <p>Detaylı Raporlar</p>
                    </div>
                </div>
            </section>

            {/* İstatistikler */}
            <section className="stats-section">
                <div className="stats-container">
                    <div className="stat-item">
                        <div className="stat-icon">👥</div>
                        <div className="stat-number">{formatNumber(animatedNumbers.users)}</div>
                        <div className="stat-label">Mutlu Kullanıcı</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">💳</div>
                        <div className="stat-number">{formatNumber(animatedNumbers.transactions)}</div>
                        <div className="stat-label">İşlem</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">💎</div>
                        <div className="stat-number">{formatNumber(animatedNumbers.savings)}₺</div>
                        <div className="stat-label">Toplam Tasarruf</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">⭐</div>
                        <div className="stat-number">{animatedNumbers.rating}</div>
                        <div className="stat-label">Kullanıcı Puanı</div>
                    </div>
                </div>
            </section>

            {/* Özellikler */}
            <section className="features-section">
                <h2 className="section-title">✨ Neden TakipApp?</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Kullanıcı Yorumları */}
            <section className="reviews-section">
                <h2 className="section-title">💬 Kullanıcılarımız Ne Diyor?</h2>
                <div className="reviews-container">
                    <div className="reviews-grid">
                        {reviews.map((review, index) => (
                            <div key={index} className="review-card">
                                <div className="review-avatar">{review.avatar}</div>
                                <div className="review-content">
                                    <p className="review-comment">"{review.comment}"</p>
                                    <div className="review-author">
                                        <h4>{review.name}</h4>
                                        <span>{review.role}</span>
                                    </div>
                                    <div className="review-rating">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <span key={i} className="star">⭐</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-content">
                    <h2>🚀 Finansal Geleceğinizi Bugün Planlayın</h2>
                    <p>Binlerce kullanıcı gibi siz de finansal kontrolü elinize alın!</p>
                    <button className="cta-button" onClick={() => window.location.href = '/harcama-ekle'}>
                        💰 Ücretsiz Başla
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>💸 TakipApp</h3>
                        <p>Finansal özgürlüğünüz için modern çözümler</p>
                    </div>
                    <div className="footer-section">
                        <h4>Özellikler</h4>
                        <ul>
                            <li>Harcama Takibi</li>
                            <li>Gelir Yönetimi</li>
                            <li>Kategori Analizi</li>
                            <li>Detaylı Raporlar</li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>İletişim</h4>
                        <ul>
                            <li>📧 info@takipapp.com</li>
                            <li>📱 +90 555 123 45 67</li>
                            <li>📍 İstanbul, Türkiye</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 TakipApp. Tüm hakları saklıdır.</p>
                </div>
            </footer>
        </div>
    );
}

export default AnaSayfa;


