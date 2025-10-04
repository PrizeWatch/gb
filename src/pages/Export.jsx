
import React from 'react';
import CodeBlock from '@/components/export/CodeBlock';

export default function ExportPage() {
  const indexHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmartViews - Gagnez de l'argent en regardant des vidéos</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com/"></script>
    <style>
        body { font-family: 'Poppins', sans-serif; }
        .bg-clip-text { -webkit-background-clip: text; background-clip: text; }
        .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 50% { opacity: .5; } }
        .timer-glow { animation: timer-glow-anim 2s infinite ease-in-out; }
        @keyframes timer-glow-anim { 0%, 100% { box-shadow: 0 0 20px rgba(74, 222, 128, 0.3); } 50% { box-shadow: 0 0 40px rgba(74, 222, 128, 0.6); } }
        
        /* Smooth image transition */
        .phone-image {
            transition: opacity 0.8s ease-in-out;
        }
        
        /* Balance animation */
        .balance-update {
            animation: balance-pulse 0.6s ease-out;
        }
        @keyframes balance-pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    </style>
</head>
<body class="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">

    <!-- Navigation -->
    <nav class="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-lime-400/20">
        <div class="max-w-7xl mx-auto px-6 py-4">
            <div class="flex justify-between items-center">
                <a href="#" class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-r from-yellow-300 to-green-400 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                    </div>
                    <span class="text-xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent">SmartViews</span>
                </a>
                <a href="https://t.me/your_telegram_bot" target="_blank" class="bg-gradient-to-r from-yellow-300 to-green-400 hover:from-yellow-200 hover:to-green-300 text-black font-semibold gap-2 shadow-lg shadow-green-500/30 px-4 py-2 rounded-md flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    <span class="ml-2">Rejoindre</span>
                </a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 px-6 overflow-hidden text-center">
        <div class="max-w-4xl mx-auto flex flex-col items-center">
            <div class="inline-flex items-center bg-gradient-to-r from-yellow-300/20 to-green-400/20 text-lime-400 border border-lime-400/30 shadow-lg shadow-lime-400/20 px-3 py-1 rounded-full text-sm mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M5 3v4"></path><path d="M19 17v4"></path><path d="M3 5h4"></path><path d="M17 19h4"></path><path d="M12 3v4"></path><path d="M12 17v4"></path><path d="M3 12h4"></path><path d="M17 12h4"></path><path d="M8 5h8"></path><path d="M8 19h8"></path><path d="M5 8v8"></path><path d="M19 8v8"></path></svg>
                Nouveau concept révolutionnaire
            </div>

            <h1 class="text-5xl lg:text-7xl font-bold leading-tight text-white">
                Regardez des vidéos et
                <span class="bg-gradient-to-r from-yellow-300 via-green-400 to-yellow-300 bg-clip-text text-transparent block animate-pulse-slow">soyez récompensé</span>
            </h1>

            <p class="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto mt-6">
                Transformez votre temps libre en récompenses. Gagnez des points en regardant les vidéos les plus populaires directement sur Telegram.
            </p>

            <div class="relative my-12">
                <!-- Phone mockup container -->
                <div class="relative">
                    <!-- Phone Frame -->
                    <div class="relative w-80 h-[600px] bg-black rounded-[3rem] p-2 shadow-2xl shadow-green-500/30 border border-lime-400/20">
                        <div class="w-full h-full bg-gray-900 rounded-[2.5rem] overflow-hidden relative border border-gray-700">
                            <div class="absolute inset-0">
                                <div class="relative w-full h-full">
                                    <img id="phone-image" src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/a49f3f3b6_2025-09-12120154.png" alt="Contenu vidéo" class="phone-image w-full h-full object-cover">
                                    <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                                        <div id="balance-display" class="bg-gradient-to-r from-yellow-300 to-green-400 rounded-xl px-4 py-3 shadow-lg shadow-green-500/50">
                                            <div class="flex items-center gap-2">
                                                <span class="text-black font-medium text-lg">Solde :</span>
                                                <span id="phone-balance" class="text-black font-bold text-xl">50</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-lime-400/30 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="flex flex-wrap gap-4 justify-center">
                <a href="https://t.me/your_telegram_bot" target="_blank" class="text-lg bg-gradient-to-r from-yellow-300 to-green-400 hover:from-yellow-200 hover:to-green-300 text-black font-semibold gap-2 shadow-lg shadow-green-500/50 px-6 py-3 rounded-md flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    <span class="ml-2">Commencer maintenant</span>
                </a>
                <a href="#how-it-works" class="text-lg gap-2 border border-lime-400/50 text-lime-400 hover:bg-lime-400/10 px-6 py-3 rounded-md flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    <span class="ml-2">Voir la démo</span>
                </a>
            </div>
        </div>

        <!-- Background decorations -->
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-yellow-300/10 to-green-400/10 rounded-full blur-3xl" />
        <div class="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-green-400/10 to-yellow-300/10 rounded-full blur-2xl" />
        <div class="absolute bottom-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-yellow-300/5 to-green-400/5 rounded-full blur-xl" />
    </section>

    <!-- Stats Section -->
    <section class="py-20 px-6 bg-black relative overflow-hidden border-y border-lime-400/20">
        <div class="max-w-7xl mx-auto relative z-10">
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div class="text-center">
                    <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-yellow-300 to-green-400 p-5 shadow-2xl shadow-green-500/50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </div>
                    <div class="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent mb-2">2.5M+</div>
                    <div class="text-lg text-gray-300">Vidéos vues</div>
                </div>
                <div class="text-center">
                    <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-green-400 to-yellow-300 p-5 shadow-2xl shadow-green-500/50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>
                    </div>
                    <div class="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent mb-2">50K+</div>
                    <div class="text-lg text-gray-300">Utilisateurs actifs</div>
                </div>
                <div class="text-center">
                    <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-yellow-300 to-green-400 p-5 shadow-2xl shadow-green-500/50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    </div>
                    <div class="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent mb-2">12M+</div>
                    <div class="text-lg text-gray-300">Points distribués</div>
                </div>
                <div class="text-center">
                    <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-green-400 to-yellow-300 p-5 shadow-2xl shadow-green-500/50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 19.88a2.89 2.89 0 0 0-4.12 0l-2.26 2.26a1.44 1.44 0 0 0 0 2.04l3.08 3.08a1.44 1.44 0 0 0 2.04 0l2.26-2.26a2.89 2.89 0 0 0 0-4.12z"></path><path d="M12.22 19.88a2.89 2.89 0 0 1 4.12 0l2.26 2.26a1.44 1.44 0 0 1 0 2.04l-3.08 3.08a1.44 1.44 0 0 1-2.04 0l-2.26-2.26a2.89 2.89 0 0 1 0-4.12z"></path><path d="m14 2-3.12 3.12a2.89 2.89 0 0 0 0 4.12L14 12.36a2.89 2.89 0 0 0 4.12 0L21.24 9.24a1.44 1.44 0 0 0 0-2.04L18.16 4.12a1.44 1.44 0 0 0-2.04 0L14 6.16a2.89 2.89 0 0 0-4.12 0L6.76 9.24a1.44 1.44 0 0 0 0 2.04l3.08 3.08a1.44 1.44 0 0 0 2.04 0l3.12-3.12a2.89 2.89 0 0 0 0-4.12L12 4.12"></path></svg>
                    </div>
                    <div class="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent mb-2">98%</div>
                    <div class="text-lg text-gray-300">Taux de satisfaction</div>
                </div>
            </div>
        </div>
    </section>

    <!-- How it works -->
    <section id="how-it-works" class="py-20 px-6 bg-gray-900">
        <div class="max-w-7xl mx-auto">
            <div class="text-center space-y-6 mb-16">
                <h2 class="text-4xl lg:text-5xl font-bold text-white">Comment <span class="bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent">commencer</span></h2>
                <p class="text-xl text-gray-300 max-w-3xl mx-auto">Soyez récompensé en quelques clics. C'est aussi simple que ça.</p>
            </div>
            <div class="grid md:grid-cols-3 gap-8">
                <div class="text-center">
                    <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-yellow-300 to-green-400 p-5 shadow-2xl shadow-green-500/50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>
                    </div>
                    <div class="bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent text-2xl font-bold mb-2">1</div>
                    <h3 class="text-xl font-bold text-white mb-3">Créez un compte</h3>
                    <p class="text-gray-300">Inscrivez-vous sur notre plateforme et rejoignez notre chaîne Telegram. Nous acceptons les utilisateurs de tous les pays !</p>
                </div>
                <div class="text-center">
                    <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-yellow-300 to-green-400 p-5 shadow-2xl shadow-green-500/50 flex items-center justify-center">
                         <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 8-6 4 6 4V8Z"></path><rect width="14" height="12" x="2" y="6" rx="2" ry="2"></rect></svg>
                    </div>
                    <div class="bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent text-2xl font-bold mb-2">2</div>
                    <h3 class="text-xl font-bold text-white mb-3">Commencez à regarder des vidéos</h3>
                    <p class="text-gray-300">Regardez les vidéos TikTok envoyées sur notre chaîne Telegram et laissez des commentaires simples ou des likes.</p>
                </div>
                <div class="text-center">
                    <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-yellow-300 to-green-400 p-5 shadow-2xl shadow-green-500/50 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>
                    </div>
                    <div class="bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent text-2xl font-bold mb-2">3</div>
                    <h3 class="text-xl font-bold text-white mb-3">Recevez une récompense</h3>
                    <p class="text-gray-300">Gagnez avec chaque vidéo regardée et évaluée. Regardez à votre rythme, quand et où vous voulez.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="py-20 px-6 bg-black">
      <div class="max-w-7xl mx-auto">
        <div class="text-center space-y-6 mb-16">
          <h2 class="text-4xl lg:text-5xl font-bold text-white">Ce que nos utilisateurs <span class="bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">disent de nous</span></h2>
          <p class="text-xl text-gray-300 max-w-3xl mx-auto">Des histoires vraies de personnes dont la vie a été positivement impactée.</p>
        </div>
        <div class="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="h-full flex flex-col justify-between bg-gray-900/50 border border-gray-700 p-6 rounded-lg">
                <div>
                  <div class="flex items-center gap-1 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                  </div>
                  <p class="text-gray-300 italic">"En tant qu'étudiante, SmartViews est une bouée de sauvetage. Je peux économiser pour mon dîner entre amis simplement en regardant des vidéos entre les cours. C'est si simple et vraiment amusant !"</p>
                </div>
                <div class="mt-6 pt-6 border-t border-gray-700">
                  <p class="font-bold text-white">Marie S.</p>
                  <p class="text-sm text-gray-400">Étudiante</p>
                </div>
            </div>
            <div class="h-full flex flex-col justify-between bg-gray-900/50 border border-gray-700 p-6 rounded-lg">
                <div>
                  <div class="flex items-center gap-1 mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                  </div>
                  <p class="text-gray-300 italic">"Application incroyable. Au lieu de perdre du temps à faire défiler, je peux regarder des vidéos et être réellement récompensé. Mon temps libre me semble beaucoup plus précieux."</p>
                </div>
                <div class="mt-6 pt-6 border-t border-gray-700">
                  <p class="font-bold text-white">David L.</p>
                  <p class="text-sm text-gray-400">Directeur marketing</p>
                </div>
            </div>
            <div class="h-full flex flex-col justify-between bg-gray-900/50 border border-gray-700 p-6 rounded-lg">
                <div>
                  <div class="flex items-center gap-1 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-lime-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                  </div>
                  <p class="text-gray-300 italic">"Trouver quelque chose de fiable à faire pendant mon temps libre était difficile jusqu'à ce que je trouve SmartViews. C'est constant, facile, et je peux le faire n'importe où. Un super petit bonus dans ma journée."</p>
                </div>
                <div class="mt-6 pt-6 border-t border-gray-700">
                  <p class="font-bold text-white">Anita P.</p>
                  <p class="text-sm text-gray-400">Indépendante</p>
                </div>
            </div>
        </div>
      </div>
    </section>

    <!-- Promotion Section -->
    <section class="py-20 px-6 bg-black border-y border-green-500/30 relative overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-yellow-300"></div>
        <div class="max-w-4xl mx-auto text-center">
            <div class="space-y-8">
                <h2 class="text-3xl lg:text-4xl font-bold text-green-400 mb-8">L'offre spéciale se termine dans :</h2>
                <div class="flex justify-center items-center gap-4 flex-wrap">
                    <div class="timer-glow bg-black border-2 border-green-400 rounded-2xl p-6 w-24 h-28 flex flex-col justify-center items-center">
                        <div id="hours" class="text-3xl font-bold text-green-400">00</div>
                        <div class="text-sm text-green-300 mt-1">Heures</div>
                    </div>
                    <div class="timer-glow bg-black border-2 border-green-400 rounded-2xl p-6 w-24 h-28 flex flex-col justify-center items-center" style="animation-delay: 0.5s;">
                        <div id="minutes" class="text-3xl font-bold text-green-400">00</div>
                        <div class="text-sm text-green-300 mt-1">Minutes</div>
                    </div>
                    <div class="timer-glow bg-black border-2 border-green-400 rounded-2xl p-6 w-24 h-28 flex flex-col justify-center items-center" style="animation-delay: 1s;">
                        <div id="seconds" class="text-3xl font-bold text-green-400">00</div>
                        <div class="text-sm text-green-300 mt-1">Secondes</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- CTA Section -->
    <section class="py-20 px-6 bg-gradient-to-r from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div class="max-w-4xl mx-auto text-center relative z-10">
            <div class="space-y-8">
                <h2 class="text-4xl lg:text-5xl font-bold text-white">
                    Prêt à commencer à <span class="bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent">collecter des récompenses ?</span>
                </h2>
                <p class="text-xl text-gray-300 max-w-2xl mx-auto">
                    Rejoignez des milliers d'utilisateurs qui transforment leur temps d'écran en superbes récompenses directement sur Telegram.
                </p>
                <a href="https://t.me/your_telegram_bot" target="_blank" class="inline-block text-lg bg-gradient-to-r from-yellow-300 to-green-400 hover:from-yellow-200 hover:to-green-300 text-black font-semibold gap-2 px-8 py-4 rounded-md shadow-2xl shadow-green-500/50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-block -mt-1"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    <span class="ml-2">Rejoindre sur Telegram</span>
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="py-12 px-6 bg-black border-t border-lime-400/20">
        <div class="max-w-7xl mx-auto">
            <div class="flex flex-col md:flex-row justify-between items-center gap-8">
                <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-r from-yellow-300 to-green-400 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                    </div>
                    <span class="text-xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent">SmartViews</span>
                </div>
                <div class="flex flex-col md:flex-row items-center gap-6">
                    <div class="flex gap-6 text-gray-400">
                        <a href="privacy.html" class="hover:text-lime-400 transition-colors">Politique de confidentialité</a>
                        <a href="terms.html" class="hover:text-lime-400 transition-colors">Conditions d'utilisation</a>
                    </div>
                    <div class="text-gray-500">© 2025 SmartViews. Tous droits réservés.</div>
                </div>
            </div>
        </div>
    </footer>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            // Countdown timer
            const promotionEndTime = new Date().getTime() + (24 * 60 * 60 * 1000); 
            const timerInterval = setInterval(() => {
                const now = new Date().getTime();
                const distance = promotionEndTime - now;
                if (distance < 0) {
                    clearInterval(timerInterval);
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
            }, 1000);
            
            // Smooth image slideshow
            const videoMockups = [
                { image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/a49f3f3b6_2025-09-12120154.png", balance: 50 },
                { image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/78f2fc6ec_2025-09-12125407.png", balance: 100 },
                { image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/3a52237b7_2025-09-12132126.png", balance: 125 },
                { image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c3c0897b5c72e28f3e957c/1b5b92d7d_2025-09-12132437.png", balance: 200 }
            ];
            
            let currentVideoIndex = 0;
            const phoneImage = document.getElementById('phone-image');
            const phoneBalance = document.getElementById('phone-balance');
            const balanceDisplay = document.getElementById('balance-display');
            
            function changeVideo() {
                // Start fade out
                phoneImage.style.opacity = '0';
                
                setTimeout(() => {
                    // Change to next video
                    currentVideoIndex = (currentVideoIndex + 1) % videoMockups.length;
                    const nextVideo = videoMockups[currentVideoIndex];
                    
                    // Update image and balance
                    phoneImage.src = nextVideo.image;
                    phoneBalance.textContent = nextVideo.balance;
                    
                    // Add balance animation
                    balanceDisplay.classList.add('balance-update');
                    setTimeout(() => {
                        balanceDisplay.classList.remove('balance-update');
                    }, 600);
                    
                    // Fade back in
                    phoneImage.style.opacity = '1';
                }, 800); // Wait for fade out to complete (increased for smoother feel)
            }
            
            // Change video every 3 seconds
            setInterval(changeVideo, 3000);
        });
    </script>
</body>
</html>
`;

  const privacyHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Politique de confidentialité - SmartViews</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com/"></script>
    <style>
        body { font-family: 'Poppins', sans-serif; }
    </style>
</head>
<body class="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
    <div class="min-h-screen p-6 md:p-12">
        <div class="max-w-4xl mx-auto">
            <a href="index.html" class="mb-8 inline-flex items-center gap-2 border border-lime-400/50 text-lime-400 hover:bg-lime-400/10 px-4 py-2 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Retour à l'accueil
            </a>
            <h1 class="text-4xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent mb-6">Politique de confidentialité</h1>
            <div class="space-y-4 text-gray-300">
                <p>Dernière mise à jour : 12 septembre 2025</p>
                <p>
                    Bienvenue sur SmartViews. Nous nous engageons à protéger vos informations personnelles et votre droit à la vie privée. Si vous avez des questions ou des préoccupations concernant notre politique ou nos pratiques concernant vos informations personnelles, veuillez nous contacter.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">1. INFORMATIONS QUE NOUS COLLECTONS</h2>
                <p>
                    Nous collectons les informations personnelles que vous nous fournissez volontairement lorsque vous vous inscrivez sur l'application, manifestez un intérêt à obtenir des informations sur nous ou nos produits et services, lorsque vous participez à des activités sur l'application ou lorsque vous nous contactez.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">2. COMMENT NOUS UTILISONS VOS INFORMATIONS</h2>
                <p>
                    Nous utilisons les informations personnelles collectées via notre application à diverses fins commerciales décrites ci-dessous. Nous traitons vos informations personnelles à ces fins en nous fondant sur nos intérêts commerciaux légitimes, afin de conclure ou d'exécuter un contrat avec vous, avec votre consentement et/ou pour nous conformer à nos obligations légales.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">3. VOS INFORMATIONS SERONT-ELLES PARTAGÉES ?</h2>
                <p>
                    Nous ne partageons les informations qu'avec votre consentement, pour nous conformer aux lois, pour vous fournir des services, pour protéger vos droits ou pour remplir des obligations commerciales.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">4. COOKIES ET TECHNOLOGIES SIMILAIRES</h2>
                <p>
                    Nous pouvons utiliser des cookies et des technologies de suivi similaires pour accéder à ou stocker des informations. Les informations spécifiques sur la façon dont nous utilisons ces technologies et comment vous pouvez refuser certains cookies sont définies dans notre Politique de Cookies.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">5. VOS DROITS DE CONFIDENTIALITÉ</h2>
                <p>
                    Dans certaines régions (comme l'EEE et le Royaume-Uni), vous avez certains droits en vertu des lois applicables de protection des données. Ceux-ci peuvent inclure le droit (i) de demander l'accès et d'obtenir une copie de vos informations personnelles, (ii) de demander la rectification ou l'effacement ; (iii) de restreindre le traitement de vos informations personnelles ; et (iv) le cas échéant, à la portabilité des données.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">6. CONTACTEZ-NOUS</h2>
                <p>
                    Si vous avez des questions ou des commentaires sur cette politique, vous pouvez nous envoyer un e-mail à privacy@smartviews.com.
                </p>
            </div>
        </div>
    </div>
</body>
</html>
`;

  const termsHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Conditions d'utilisation - SmartViews</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com/"></script>
    <style>
        body { font-family: 'Poppins', sans-serif; }
    </style>
</head>
<body class="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
    <div class="min-h-screen p-6 md:p-12">
        <div class="max-w-4xl mx-auto">
            <a href="index.html" class="mb-8 inline-flex items-center gap-2 border border-lime-400/50 text-lime-400 hover:bg-lime-400/10 px-4 py-2 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Retour à l'accueil
            </a>
            <h1 class="text-4xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent mb-6">Conditions d'utilisation</h1>
            <div class="space-y-4 text-gray-300">
                <p>Dernière mise à jour : 12 septembre 2025</p>
                <h2 class="text-2xl font-bold text-white pt-4">1. ACCEPTATION DES CONDITIONS</h2>
                <p>
                    En utilisant nos services, vous acceptez d'être lié par ces Conditions. Si vous n'acceptez pas d'être lié par ces Conditions, n'utilisez pas les services.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">2. MODIFICATIONS DES CONDITIONS OU DES SERVICES</h2>
                <p>
                    Nous pouvons mettre à jour les Conditions à tout moment, à notre seule discrétion. Si nous le faisons, nous vous en informerons soit en publiant les Conditions mises à jour sur le Site, soit par d'autres communications.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">3. QUI PEUT UTILISER LES SERVICES</h2>
                <p>
                    Vous ne pouvez utiliser les Services que si vous avez 18 ans ou plus et que vous êtes capable de conclure un contrat exécutoire avec SmartViews et que vous n'êtes pas interdit d'utiliser les Services en vertu de la loi applicable.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">4. UTILISATION ACCEPTABLE</h2>
                <p>
                    Vous acceptez de ne pas utiliser les Services à des fins illégales ou interdites par ces Conditions. Vous ne pouvez pas use les Services de manière qui pourrait endommager, désactiver, surcharger ou compromettre les Services.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">5. CONTENU UTILISATEUR</h2>
                <p>
                    Nos Services peuvent vous permettre de publier, lier, stocker, partager et mettre à disposition certaines informations, textes, graphiques, vidéos ou autres matériels ("Contenu"). Vous êtes responsable du Contenu que vous publiez sur ou via les Services.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">6. POLITIQUE DE CONFIDENTIALITÉ</h2>
                <p>
                    Votre vie privée est importante pour nous. Veuillez consulter notre Politique de confidentialité, qui décrit également comment nous collectons, utilisons et partageons vos informations lorsque vous utilisez nos Services.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">7. RÉSILIATION</h2>
                <p>
                    We can terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Conditions.
                </p>
                <h2 class="text-2xl font-bold text-white pt-4">8. CONTACTEZ-NOUS</h2>
                <p>
                    Si vous avez des questions sur ces Conditions, veuillez nous contacter à terms@smartviews.com.
                </p>
            </div>
        </div>
    </div>
</body>
</html>
`;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-300 to-green-400 bg-clip-text text-transparent mb-4">
          Export du code HTML pour la France
        </h1>
        <p className="text-gray-300 mb-8">
          Cette plateforme ne permet pas de créer directement des fichiers HTML. Copiez le code ci-dessous et sauvegardez-le dans des fichiers nommés <code className="bg-gray-700 px-1 rounded-md">index.html</code>, <code className="bg-gray-700 px-1 rounded-md">privacy.html</code> et <code className="bg-gray-700 px-1 rounded-md">terms.html</code> pour pouvoir les uploader sur votre serveur web.
        </p>

        <CodeBlock title="index.html" code={indexHtml.trim()} />
        <CodeBlock title="privacy.html" code={privacyHtml.trim()} />
        <CodeBlock title="terms.html" code={termsHtml.trim()} />
      </div>
    </div>
  );
}
