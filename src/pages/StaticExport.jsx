import React from 'react';
import CodeBlock from '@/components/export/CodeBlock';

export default function StaticExportPage() {
  const htmlCode = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vidoza - Monétisez Votre Temps Libre</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Poppins', sans-serif;
            background: #111827;
            color: #e5e7eb;
            overflow-x: hidden;
        }
        
        .container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 24px;
        }
        
        /* Navigation */
        .nav {
            position: fixed;
            top: 0;
            width: 100%;
            z-index: 50;
            background: rgba(17, 24, 39, 0.8);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(190, 18, 60, 0.5);
        }
        
        .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 24px;
        }
        
        .logo {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .logo-icon {
            width: 32px;
            height: 32px;
            border-radius: 8px;
            background: linear-gradient(to right, #e11d48, #dc2626);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .logo-text {
            font-size: 20px;
            font-weight: 700;
            background: linear-gradient(to right, #f43f5e, #ef4444, #f43f5e);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
        
        .nav-btn {
            background: linear-gradient(to right, #e11d48, #dc2626);
            color: white;
            padding: 8px 16px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
            box-shadow: 0 10px 25px rgba(225, 29, 72, 0.3);
        }
        
        .nav-btn:hover {
            background: linear-gradient(to right, #be185d, #b91c1c);
            transform: translateY(-2px);
        }
        
        /* Timer Section */
        .timer-section {
            padding: 80px 24px 32px;
            background: linear-gradient(to bottom, #0c0a09, #111827);
            border-bottom: 1px solid rgba(190, 18, 60, 0.5);
            text-align: center;
        }
        
        .timer-title {
            font-size: 24px;
            font-weight: 700;
            color: #fb7185;
            margin-bottom: 24px;
        }
        
        .timer-display {
            display: flex;
            justify-content: center;
            align-items: baseline;
            gap: 16px;
            font-variant-numeric: tabular-nums;
        }
        
        .timer-item {
            text-align: center;
        }
        
        .timer-number {
            font-size: 32px;
            font-weight: 700;
            color: #fda4af;
        }
        
        .timer-label {
            font-size: 12px;
            color: #9ca3af;
            margin-top: 4px;
        }
        
        .timer-colon {
            font-size: 24px;
            font-weight: 700;
            color: #be185d;
            padding-bottom: 20px;
        }
        
        /* Hero Section */
        .hero {
            position: relative;
            padding: 48px 24px 80px;
            text-align: center;
            overflow: hidden;
        }
        
        .hero-title {
            font-size: 64px;
            font-weight: 700;
            line-height: 1.1;
            color: #f9fafb;
            margin-bottom: 24px;
        }
        
        .hero-highlight {
            background: linear-gradient(to right, #f43f5e, #ef4444, #f43f5e);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            display: block;
            animation: pulse 3s infinite;
        }
        
        .hero-subtitle {
            font-size: 20px;
            color: #9ca3af;
            line-height: 1.6;
            max-width: 640px;
            margin: 0 auto 48px;
        }
        
        /* Phone Mockup */
        .phone-container {
            position: relative;
            display: flex;
            justify-content: center;
            margin: 48px 0;
        }
        
        .phone-glow {
            position: absolute;
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, rgba(190, 18, 60, 0.3), rgba(220, 38, 38, 0.3), transparent);
            border-radius: 50%;
            filter: blur(40px);
            animation: glow-pulse 4s ease-in-out infinite;
        }
        
        .phone-frame {
            position: relative;
            width: 320px;
            height: 600px;
            background: #111827;
            border-radius: 48px;
            padding: 8px;
            box-shadow: 0 25px 50px rgba(225, 29, 72, 0.2);
            border: 1px solid rgba(190, 18, 60, 0.2);
        }
        
        .phone-screen {
            width: 100%;
            height: 100%;
            background: #000;
            border-radius: 40px;
            overflow: hidden;
            position: relative;
            border: 1px solid #374151;
        }
        
        .video-content {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #1f2937, #374151);
        }
        
        .video-icon {
            opacity: 0.6;
        }
        
        .balance-display {
            position: absolute;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(to right, #e11d48, #dc2626);
            border-radius: 12px;
            padding: 12px 16px;
            box-shadow: 0 10px 25px rgba(220, 38, 38, 0.4);
            animation: balance-pulse 0.6s ease-out;
        }
        
        .balance-text {
            color: white;
            font-weight: 600;
            font-size: 18px;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        
        .balance-amount {
            font-weight: 700;
            font-size: 20px;
        }
        
        .phone-indicator {
            position: absolute;
            bottom: 8px;
            left: 50%;
            transform: translateX(-50%);
            width: 128px;
            height: 4px;
            background: rgba(190, 18, 60, 0.3);
            border-radius: 50px;
        }
        
        /* CTA Buttons */
        .cta-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            justify-content: center;
            margin-top: 48px;
        }
        
        .btn-primary {
            background: linear-gradient(to right, #e11d48, #dc2626);
            color: white;
            padding: 16px 32px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            font-size: 18px;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
            box-shadow: 0 10px 25px rgba(225, 29, 72, 0.3);
            border: none;
            cursor: pointer;
        }
        
        .btn-primary:hover {
            background: linear-gradient(to right, #be185d, #b91c1c);
            transform: translateY(-2px);
            box-shadow: 0 20px 40px rgba(225, 29, 72, 0.4);
        }
        
        /* Stats Section */
        .stats-section {
            padding: 80px 24px;
            background: #0c0a09;
            border-top: 1px solid rgba(190, 18, 60, 0.5);
            border-bottom: 1px solid rgba(190, 18, 60, 0.5);
            position: relative;
            overflow: hidden;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 32px;
        }
        
        .stat-item {
            text-align: center;
        }
        
        .stat-icon {
            width: 80px;
            height: 80px;
            margin: 0 auto 24px;
            border-radius: 16px;
            background: linear-gradient(to right, #e11d48, #dc2626);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 25px 50px rgba(225, 29, 72, 0.2);
        }
        
        .stat-value {
            font-size: 48px;
            font-weight: 700;
            background: linear-gradient(to right, #fb7185, #f87171);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 8px;
        }
        
        .stat-label {
            font-size: 18px;
            color: #9ca3af;
        }
        
        /* Steps Section */
        .steps-section {
            padding: 80px 24px;
            background: #111827;
        }
        
        .section-title {
            text-align: center;
            margin-bottom: 64px;
        }
        
        .section-title h2 {
            font-size: 48px;
            font-weight: 700;
            color: #f9fafb;
            margin-bottom: 24px;
        }
        
        .section-highlight {
            background: linear-gradient(to right, #f43f5e, #ef4444, #f43f5e);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
        
        .section-subtitle {
            font-size: 20px;
            color: #9ca3af;
            max-width: 768px;
            margin: 0 auto;
        }
        
        .steps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 32px;
        }
        
        .step-item {
            text-align: center;
        }
        
        .step-icon {
            width: 80px;
            height: 80px;
            margin: 0 auto 24px;
            border-radius: 16px;
            background: linear-gradient(to right, #e11d48, #dc2626);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 25px 50px rgba(225, 29, 72, 0.2);
        }
        
        .step-number {
            font-size: 24px;
            font-weight: 700;
            background: linear-gradient(to right, #f43f5e, #ef4444);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            margin-bottom: 8px;
        }
        
        .step-title {
            font-size: 20px;
            font-weight: 700;
            color: #f9fafb;
            margin-bottom: 12px;
        }
        
        .step-description {
            color: #9ca3af;
            line-height: 1.6;
        }
        
        /* Testimonials */
        .testimonials-section {
            padding: 80px 24px;
            background: #0c0a09;
        }
        
        .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 32px;
        }
        
        .testimonial-card {
            background: linear-gradient(135deg, rgba(17, 24, 39, 0.8), rgba(55, 65, 81, 0.8));
            border: 1px solid rgba(190, 18, 60, 0.5);
            border-radius: 16px;
            padding: 32px;
            position: relative;
            backdrop-filter: blur(8px);
            transition: all 0.5s ease;
        }
        
        .testimonial-card:hover {
            border-color: #e11d48;
            box-shadow: 0 25px 50px rgba(225, 29, 72, 0.4);
        }
        
        .quote-icon {
            position: absolute;
            top: -16px;
            left: -16px;
            width: 32px;
            height: 32px;
            background: linear-gradient(to right, #e11d48, #dc2626);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 10px 25px rgba(225, 29, 72, 0.3);
        }
        
        .stars {
            display: flex;
            gap: 4px;
            margin-bottom: 24px;
        }
        
        .star {
            color: #fbbf24;
            fill: #fbbf24;
        }
        
        .testimonial-text {
            color: #d1d5db;
            font-size: 18px;
            line-height: 1.6;
            font-style: italic;
            margin-bottom: 24px;
        }
        
        .testimonial-author {
            display: flex;
            align-items: center;
            gap: 16px;
            padding-top: 24px;
            border-top: 1px solid rgba(190, 18, 60, 0.5);
        }
        
        .author-avatar {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: linear-gradient(to right, #e11d48, #dc2626);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 700;
            font-size: 18px;
            box-shadow: 0 10px 25px rgba(225, 29, 72, 0.3);
        }
        
        .author-name {
            font-weight: 700;
            color: #f9fafb;
            font-size: 18px;
        }
        
        .author-role {
            color: #fb7185;
            font-size: 14px;
            font-weight: 500;
        }
        
        /* CTA Section */
        .cta-section {
            padding: 80px 24px;
            background: #0c0a09;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .cta-content {
            max-width: 1024px;
            margin: 0 auto;
            position: relative;
            z-index: 10;
        }
        
        .cta-title {
            font-size: 48px;
            font-weight: 700;
            color: #f9fafb;
            margin-bottom: 24px;
        }
        
        .cta-subtitle {
            font-size: 20px;
            color: #9ca3af;
            max-width: 512px;
            margin: 0 auto 48px;
        }
        
        /* Footer */
        .footer {
            padding: 48px 24px;
            background: #0c0a09;
            border-top: 1px solid rgba(190, 18, 60, 0.5);
        }
        
        .footer-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 32px;
        }
        
        .footer-links {
            display: flex;
            gap: 24px;
            color: #9ca3af;
        }
        
        .footer-links a {
            color: #9ca3af;
            text-decoration: none;
            transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
            color: #fb7185;
        }
        
        .footer-copyright {
            color: #6b7280;
        }
        
        /* Background Effects */
        .bg-decoration {
            position: absolute;
            border-radius: 50%;
            filter: blur(100px);
            pointer-events: none;
        }
        
        .bg-decoration-1 {
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, rgba(190, 18, 60, 0.1), rgba(220, 38, 38, 0.1), transparent);
        }
        
        .bg-decoration-2 {
            top: 25%;
            right: 25%;
            width: 256px;
            height: 256px;
            background: radial-gradient(circle, rgba(220, 38, 38, 0.1), rgba(190, 18, 60, 0.1), transparent);
        }
        
        .bg-decoration-3 {
            bottom: 25%;
            left: 25%;
            width: 192px;
            height: 192px;
            background: radial-gradient(circle, rgba(190, 18, 60, 0.05), rgba(220, 38, 38, 0.05), transparent);
        }
        
        /* Animations */
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
        
        @keyframes glow-pulse {
            0%, 100% { 
                transform: translate(-50%, -50%) scale(1);
                opacity: 0.3;
            }
            50% { 
                transform: translate(-50%, -50%) scale(1.2);
                opacity: 0.6;
            }
        }
        
        @keyframes balance-pulse {
            0% { transform: translateX(-50%) scale(1); }
            50% { transform: translateX(-50%) scale(1.1); }
            100% { transform: translateX(-50%) scale(1); }
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .hero-title {
                font-size: 48px;
            }
            
            .phone-frame {
                width: 280px;
                height: 520px;
            }
            
            .timer-number {
                font-size: 24px;
            }
            
            .section-title h2 {
                font-size: 36px;
            }
            
            .cta-title {
                font-size: 36px;
            }
        }
    </style>
</head>
<body>
    <!-- Navigation -->
    <nav class="nav">
        <div class="nav-container">
            <div class="logo">
                <div class="logo-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="0">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                </div>
                <span class="logo-text">Vidoza</span>
            </div>
            <a href="https://t.me/your_telegram_bot" target="_blank" class="nav-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                Rejoindre
            </a>
        </div>
    </nav>

    <!-- Timer Section -->
    <section class="timer-section">
        <div class="container">
            <h2 class="timer-title">Offre exclusive limitée se termine dans :</h2>
            <div class="timer-display">
                <div class="timer-item">
                    <div class="timer-number" id="hours">00</div>
                    <div class="timer-label">Heures</div>
                </div>
                <div class="timer-colon">:</div>
                <div class="timer-item">
                    <div class="timer-number" id="minutes">00</div>
                    <div class="timer-label">Minutes</div>
                </div>
                <div class="timer-colon">:</div>
                <div class="timer-item">
                    <div class="timer-number" id="seconds">00</div>
                    <div class="timer-label">Secondes</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <h1 class="hero-title">
                Monétisez Votre Temps Libre.
                <span class="hero-highlight">Regardez - Gagnez - Profitez.</span>
            </h1>
            
            <p class="hero-subtitle">
                Transformez chaque minute libre en revenus réels. Gagnez de l'argent en regardant des vidéos tendances directement sur Telegram.
            </p>

            <div class="phone-container">
                <div class="phone-glow"></div>
                <div class="phone-frame">
                    <div class="phone-screen">
                        <div class="video-content">
                            <svg class="video-icon" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="1">
                                <path d="m22 8-6 4 6 4V8Z"></path>
                                <rect width="14" height="12" x="2" y="6" rx="2" ry="2"></rect>
                            </svg>
                        </div>
                        <div class="balance-display" id="balance-display">
                            <div class="balance-text">
                                <span>Votre Solde:</span>
                                <span class="balance-amount" id="balance-amount">50</span>
                            </div>
                        </div>
                        <div class="phone-indicator"></div>
                    </div>
                </div>
            </div>

            <div class="cta-buttons">
                <a href="https://t.me/your_telegram_bot" target="_blank" class="btn-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                    Commencer à Gagner
                </a>
            </div>
        </div>

        <!-- Background decorations -->
        <div class="bg-decoration bg-decoration-1"></div>
        <div class="bg-decoration bg-decoration-2"></div>
        <div class="bg-decoration bg-decoration-3"></div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
        <div class="container">
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </div>
                    <div class="stat-value">2.8M+</div>
                    <div class="stat-label">Vidéos Regardées</div>
                </div>
                <div class="stat-item">
                    <div class="stat-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <line x1="19" y1="8" x2="19" y2="14"></line>
                            <line x1="22" y1="11" x2="16" y2="11"></line>
                        </svg>
                    </div>
                    <div class="stat-value">65K+</div>
                    <div class="stat-label">Utilisateurs Français</div>
                </div>
                <div class="stat-item">
                    <div class="stat-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                           <polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
                        </svg>
                    </div>
                    <div class="stat-value">15M+</div>
                    <div class="stat-label">Points Gagnés</div>
                </div>
                <div class="stat-item">
                    <div class="stat-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                    </div>
                    <div class="stat-value">97%</div>
                    <div class="stat-label">Satisfaction Client</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Steps Section -->
    <section class="steps-section">
        <div class="container">
            <div class="section-title">
                <h2>Votre Chemin Vers les Gains <span class="section-highlight">en 3 Étapes</span></h2>
                <p class="section-subtitle">Simple, rapide et incroyablement rentable. Suivez ces étapes :</p>
            </div>
            <div class="steps-grid">
                <div class="step-item">
                    <div class="step-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <line x1="19" y1="8" x2="19" y2="14"></line>
                            <line x1="22" y1="11" x2="16" y2="11"></line>
                        </svg>
                    </div>
                    <div class="step-number">1</div>
                    <h3 class="step-title">Inscription Instantanée</h3>
                    <p class="step-description">Rejoignez notre bot Telegram. Aucun formulaire complexe - commencez en quelques secondes.</p>
                </div>
                <div class="step-item">
                    <div class="step-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <path d="m22 8-6 4 6 4V8Z"></path>
                            <rect width="14" height="12" x="2" y="6" rx="2" ry="2"></rect>
                        </svg>
                    </div>
                    <div class="step-number">2</div>
                    <h3 class="step-title">Regardez et Gagnez</h3>
                    <p class="step-description">Visionnez les vidéos populaires que nous envoyons. Votre opinion et vos réactions sont rémunérées.</p>
                </div>
                <div class="step-item">
                    <div class="step-icon">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                    </div>
                    <div class="step-number">3</div>
                    <h3 class="step-title">Recevez Vos Gains</h3>
                    <p class="step-description">Gagnez à chaque visionnage. Retirez vos gains quand vous le souhaitez, sans restrictions.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials-section">
        <div class="container">
            <div class="section-title">
                <h2>Nам Доверяют Тысячи <span class="section-highlight">Пользователей</span></h2>
                <p class="section-subtitle">Реальные истории людей, которые уже изменили свою жизнь к лучшему с нами.</p>
            </div>
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <div class="quote-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
                            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
                        </svg>
                    </div>
                    <div class="stars">
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                    </div>
                    <p class="testimonial-text">"Я не думал, что обычные видео могут приносить награды. Vidoza реально помогает откладывать на небольшие радости!"</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">EK</div>
                        <div>
                            <p class="author-name">Ethan K.</p>
                            <p class="author-role">Студент</p>
                        </div>
                    </div>
                </div>
                
                <div class="testimonial-card">
                    <div class="quote-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
                            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
                        </svg>
                    </div>
                    <div class="stars">
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                    </div>
                    <p class="testimonial-text">"Vidoza помогает мне зарабатывать в свободное время. Несколько минут просмотра видео — и я откладываю на новый объектив!"</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">LJ</div>
                        <div>
                            <p class="author-name">Lucas J.</p>
                            <p class="author-role">Фотограф</p>
                        </div>
                    </div>
                </div>
                
                <div class="testimonial-card">
                    <div class="quote-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                            <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
                            <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
                        </svg>
                    </div>
                    <div class="stars">
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <svg class="star" width="20" height="20" viewBox="0 0 24 24">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                    </div>
                    <p class="testimonial-text">"Раньше я просто скроллила соцсети, а теперь смотрю видео и получаю бонусы. Это помогает мне инвестировать в оборудование для контента!"</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">MT</div>
                        <div>
                            <p class="author-name">Mia T.</p>
                            <p class="author-role">Блогер</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <div class="cta-content">
                <h2 class="cta-title">
                    Prêt à Commencer Votre <span class="section-highlight">Aventure Lucrative ?</span>
                </h2>
                <p class="cta-subtitle">
                    Rejoignez une communauté où le temps équivaut à l'argent. Commencez à monétiser vos vues dès aujourd'hui.
                </p>
                <a href="https://t.me/your_telegram_bot" target="_blank" class="btn-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                    Obtenir le Bonus
                </a>
            </div>
        </div>

        <!-- Background animation -->
        <div class="bg-decoration" style="top: -160px; right: -160px; width: 320px; height: 320px; background: radial-gradient(circle, rgba(190, 18, 60, 0.1), transparent); animation: glow-pulse 6s ease-in-out infinite;"></div>
        <div class="bg-decoration" style="bottom: -160px; left: -160px; width: 320px; height: 320px; background: radial-gradient(circle, rgba(220, 38, 38, 0.1), transparent); animation: glow-pulse 8s ease-in-out infinite reverse;"></div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="logo">
                    <div class="logo-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="0">
                           <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                    </div>
                    <span class="logo-text">Vidoza</span>
                </div>
                <div class="footer-links">
                    <a href="#privacy">Politique de confidentialité</a>
                    <a href="#terms">Conditions d'utilisation</a>
                </div>
                <div class="footer-copyright">
                    © 2025 Vidoza. Tous droits réservés.
                </div>
            </div>
        </div>
    </footer>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            // Timer countdown
            const promotionEndTime = new Date().getTime() + (24 * 60 * 60 * 1000);
            
            function updateTimer() {
                const now = new Date().getTime();
                const distance = promotionEndTime - now;
                
                if (distance < 0) {
                    document.getElementById('hours').textContent = '00';
                    document.getElementById('minutes').textContent = '00';
                    document.getElementById('seconds').textContent = '00';
                } else {
                    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                    
                    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
                    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
                    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
                }
            }
            
            updateTimer();
            setInterval(updateTimer, 1000);
            
            // Balance animation
            const balances = [50, 100, 125, 200];
            let currentBalanceIndex = 0;
            
            function updateBalance() {
                currentBalanceIndex = (currentBalanceIndex + 1) % balances.length;
                const balanceDisplay = document.getElementById('balance-display');
                const balanceAmount = document.getElementById('balance-amount');
                
                balanceAmount.textContent = balances[currentBalanceIndex];
                balanceDisplay.style.animation = 'none';
                setTimeout(() => {
                    balanceDisplay.style.animation = 'balance-pulse 0.6s ease-out';
                }, 10);
            }
            
            setInterval(updateBalance, 3000);
        });
    </script>
</body>
</html>`;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-500 via-red-500 to-rose-600 bg-clip-text text-transparent mb-6">
          Статическая HTML версия лендинга
        </h1>
        <p className="text-gray-300 mb-8">
          Готовая HTML страница с тёмно-бордовой палитрой, SVG иконками и французской локализацией. 
          Просто скопируйте код и сохраните как <code className="bg-gray-700 px-2 py-1 rounded">index.html</code> на вашем веб-сервере.
        </p>
        
        <CodeBlock title="index.html" code={htmlCode.trim()} />
        
        <div className="mt-8 p-6 bg-gray-800 rounded-lg border border-rose-800/50">
          <h3 className="text-xl font-bold text-rose-400 mb-4">Особенности:</h3>
          <ul className="text-gray-300 space-y-2">
            <li>✅ Чистый HTML/CSS/JavaScript - без зависимостей</li>
            <li>✅ Тёмно-бордовая цветовая палитра</li>
            <li>✅ SVG иконки с правильными stroke и fill атрибутами</li>
            <li>✅ Анимированный таймер обратного отсчёта</li>
            <li>✅ Анимация баланса на телефоне</li>
            <li>✅ Полностью адаптивный дизайн</li>
            <li>✅ Французская локализация</li>
            <li>✅ Современные градиенты и эффекты</li>
          </ul>
        </div>
      </div>
    </div>
  );
}