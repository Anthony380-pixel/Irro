const app = {
    state: {
        step: 0,
        data: {},
        results: null
    },

    init() {
        this.createParticles();
    },

    start() {
        this.switchView('view-intro', 'view-inputs');
        this.renderInputs();
    },

    switchView(fromId, toId) {
        const fromEl = document.getElementById(fromId);
        const toEl = document.getElementById(toId);

        fromEl.classList.add('opacity-0', 'scale-95');
        setTimeout(() => {
            fromEl.classList.add('hidden');
            fromEl.classList.remove('flex'); // Assuming flex is used for centering if needed, though mostly block

            toEl.classList.remove('hidden');
            // Trigger reflow
            void toEl.offsetWidth;
            toEl.classList.remove('opacity-0', 'scale-95');
        }, 500);
    },

    renderInputs() {
        const container = document.getElementById('view-inputs');
        container.innerHTML = `
            <div class="glass-panel rounded-3xl p-6 md:p-8 shadow-2xl">
                <div class="text-center mb-8">
                    <h2 class="font-serif text-3xl font-bold text-white mb-2">Your Story</h2>
                    <p class="text-white/60">Share the details of your connection</p>
                </div>
                
                <form id="love-form" onsubmit="app.handleFormSubmit(event)" class="space-y-6">
                    <!-- Section 1: The Basics -->
                    <div class="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                        <h3 class="flex items-center gap-2 text-pink-300 font-semibold mb-4">
                            <i class="ph-fill ph-users text-xl"></i> The Basics
                        </h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">Your Name</label>
                                <input type="text" name="name1" required placeholder="e.g. Romeo" 
                                    class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all">
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">Partner's Name</label>
                                <input type="text" name="name2" required placeholder="e.g. Juliet"
                                    class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all">
                            </div>
                        </div>
                        
                        <div class="space-y-2 mb-4">
                            <label class="text-sm font-medium text-white/80">How long have you known each other?</label>
                            <input type="text" name="duration" placeholder="e.g. 2 years..."
                                class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all">
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">How did you meet?</label>
                                <div class="relative">
                                    <select name="met_how" class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-pink-500 transition-all">
                                        <option value="" class="bg-slate-800">Select...</option>
                                        <option value="app" class="bg-slate-800">Dating App</option>
                                        <option value="friend" class="bg-slate-800">Through Friends</option>
                                        <option value="work" class="bg-slate-800">Work/School</option>
                                        <option value="social" class="bg-slate-800">Social Event</option>
                                        <option value="social_media" class="bg-slate-800">Social Media</option>
                                        <option value="destiny" class="bg-slate-800">Pure Destiny</option>
                                        <option value="other" class="bg-slate-800">Other</option>
                                    </select>
                                    <i class="ph-bold ph-caret-down absolute right-4 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none"></i>
                                </div>
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">Relationship Stage</label>
                                <div class="relative">
                                    <select name="stage" class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-pink-500 transition-all">
                                        <option value="" class="bg-slate-800">Select...</option>
                                        <option value="talking" class="bg-slate-800">Just Talking</option>
                                        <option value="dating" class="bg-slate-800">Dating</option>
                                        <option value="committed" class="bg-slate-800">Committed</option>
                                        <option value="engaged" class="bg-slate-800">Engaged</option>
                                        <option value="married" class="bg-slate-800">Married</option>
                                        <option value="complicated" class="bg-slate-800">It's Complicated</option>
                                    </select>
                                    <i class="ph-bold ph-caret-down absolute right-4 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Section 2: Traits -->
                    <div class="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                        <h3 class="flex items-center gap-2 text-violet-300 font-semibold mb-4">
                            <i class="ph-fill ph-sparkle text-xl"></i> Personalities
                        </h3>
                        <div class="space-y-4">
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">3 Traits describing YOU</label>
                                <div class="bg-black/20 border border-white/10 rounded-xl p-2 focus-within:border-violet-500 focus-within:ring-1 focus-within:ring-violet-500 transition-all">
                                    <div class="flex flex-wrap gap-2 mb-2" id="traits1-list"></div>
                                    <input type="text" id="trait1-input" placeholder="Type and press Enter..." 
                                        class="bg-transparent w-full text-white placeholder-white/30 focus:outline-none px-2 py-1">
                                    <input type="hidden" name="traits1" id="traits1-hidden">
                                </div>
                            </div>
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">3 Traits describing PARTNER</label>
                                <div class="bg-black/20 border border-white/10 rounded-xl p-2 focus-within:border-violet-500 focus-within:ring-1 focus-within:ring-violet-500 transition-all">
                                    <div class="flex flex-wrap gap-2 mb-2" id="traits2-list"></div>
                                    <input type="text" id="trait2-input" placeholder="Type and press Enter..." 
                                        class="bg-transparent w-full text-white placeholder-white/30 focus:outline-none px-2 py-1">
                                    <input type="hidden" name="traits2" id="traits2-hidden">
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Section 3: Visuals & Chat -->
                    <div class="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                        <h3 class="flex items-center gap-2 text-indigo-300 font-semibold mb-4">
                            <i class="ph-fill ph-image text-xl"></i> Vibe Check
                        </h3>
                        <div class="space-y-4">
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">Upload Photos (Optional)</label>
                                <div class="relative border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:bg-white/5 hover:border-pink-400 transition-all cursor-pointer group">
                                    <input type="file" name="photos" id="photo-input" multiple accept="image/*" onchange="app.handleImagePreview(event)"
                                        class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10">
                                    <div class="flex flex-col items-center gap-2 text-white/60 group-hover:text-pink-300 transition-colors">
                                        <i class="ph ph-upload-simple text-3xl"></i>
                                        <span class="text-sm">Click to upload 1-3 photos</span>
                                    </div>
                                    <div id="image-preview" class="flex justify-center gap-2 mt-4 empty:hidden"></div>
                                </div>
                                <p class="text-xs text-white/40">AI will analyze facial expressions and mood.</p>
                            </div>

                            <div class="space-y-2">
                                <label class="text-sm font-medium text-white/80">Paste a recent chat snippet</label>
                                <textarea name="chat_sample" rows="3" placeholder="Paste a short conversation here..."
                                    class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"></textarea>
                            </div>
                        </div>
                    </div>

                    <button type="submit" class="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-white font-bold text-lg shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2">
                        Reveal Our Destiny <i class="ph-fill ph-heart"></i>
                    </button>
                </form>
            </div>
        `;

        // Initialize tag inputs
        this.initTagInput('trait1-input', 'traits1-list', 'traits1-hidden');
        this.initTagInput('trait2-input', 'traits2-list', 'traits2-hidden');
    },

    initTagInput(inputId, listId, hiddenId) {
        const input = document.getElementById(inputId);
        const list = document.getElementById(listId);
        const hidden = document.getElementById(hiddenId);
        let tags = [];

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const val = input.value.trim();
                if (val && tags.length < 3) {
                    tags.push(val);
                    renderTags();
                    input.value = '';
                }
            }
        });

        function renderTags() {
            list.innerHTML = tags.map((tag, i) => `
                <span class="inline-flex items-center gap-1 bg-violet-600/80 text-white px-3 py-1 rounded-full text-sm">
                    ${tag} <i class="ph ph-x cursor-pointer hover:text-pink-300" onclick="removeTag('${listId}', ${i})"></i>
                </span>
            `).join('');
            hidden.value = tags.join(',');
        }

        window.removeTag = (lId, index) => {
            if (lId === listId) {
                tags.splice(index, 1);
                renderTags();
            }
        };
    },

    handleImagePreview(event) {
        const files = event.target.files;
        const previewContainer = document.getElementById('image-preview');
        previewContainer.innerHTML = '';

        if (files.length > 3) {
            alert("Please select max 3 photos");
            event.target.value = "";
            return;
        }

        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'w-16 h-16 object-cover rounded-lg border-2 border-white/20 shadow-md';
                previewContainer.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
    },

    handleFormSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        this.state.data = Object.fromEntries(formData.entries());

        this.switchView('view-inputs', 'view-analysis');
        this.runAnalysis();
    },

    runAnalysis() {
        const statusEl = document.getElementById('analysis-status');
        const detailEl = document.getElementById('analysis-detail');
        const progressEl = document.querySelector('.progress-fill');

        let progress = 0;
        const steps = [
            "Connecting hearts...",
            "Analyzing star signs...",
            "Calculating passion metrics...",
            "Detecting soulmate energy...",
            "Scanning facial micro-expressions...",
            "Decoding love languages...",
            "Finalizing report..."
        ];

        const interval = setInterval(() => {
            progress += 1.5;
            progressEl.style.width = `${progress}%`;

            const stepIndex = Math.floor((progress / 100) * steps.length);
            if (steps[stepIndex]) {
                statusEl.innerText = steps[stepIndex];
            }

            if (progress % 12 === 0) {
                detailEl.style.opacity = 0;
                setTimeout(() => {
                    detailEl.innerText = this.getRandomAnalysisText();
                    detailEl.style.opacity = 1;
                }, 200);
            }

            if (progress >= 100) {
                clearInterval(interval);
                this.generateResults();
            }
        }, 60);
    },

    getRandomAnalysisText() {
        const texts = [
            "Reading emotional patterns...",
            "Comparing future timelines...",
            "Checking communication compatibility...",
            "Analyzing attachment styles...",
            "Measuring romantic intensity..."
        ];
        return texts[Math.floor(Math.random() * texts.length)];
    },

    generateResults() {
        const { name1, name2, met_how, stage, traits1, traits2 } = this.state.data;

        const seed = (name1 + name2 + met_how).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const rand = (min, max, modifier = 0) => {
            const x = Math.sin(seed + modifier) * 10000;
            return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
        };

        const loveScore = rand(75, 99, 1);
        const compatibilityScore = rand(70, 98, 2);
        const passionScore = rand(65, 100, 3);
        const communicationScore = rand(60, 98, 4);
        const futurePotential = rand(80, 100, 5);
        const redFlagScore = rand(0, 15, 6);

        const insights = this.generateInsights(loveScore, met_how, stage);
        const loveLanguage = this.detectLoveLanguage(traits1, traits2);
        const redFlags = this.detectRedFlags(redFlagScore, stage);

        this.state.results = {
            loveScore, compatibilityScore, passionScore, communicationScore, futurePotential, redFlagScore,
            insights, loveLanguage, redFlags
        };

        this.showResults();
    },

    generateInsights(score, met, stage) {
        let strengths = [];
        let tips = [];

        if (met === 'app' || met === 'social_media') strengths.push("Strong digital connection foundation.");
        if (met === 'friend' || met === 'social') strengths.push("Solid social circle overlap.");
        if (met === 'destiny') strengths.push("A powerful sense of fate binds you.");

        if (score > 90) strengths.push("Incredible emotional resonance.");
        else strengths.push("Balanced and grounded partnership.");

        if (stage === 'talking') tips.push("Be open and authentic. Vulnerability is your friend right now.");
        if (stage === 'dating') tips.push("Plan a surprise date this week to keep the spark alive!");
        if (stage === 'married') tips.push("Remember to date your spouse. Small gestures mean everything.");
        else tips.push("Communication is key. Listen to understand, not to reply.");

        return {
            strengths: strengths,
            improvement: "Continue nurturing your individual hobbies to keep the relationship fresh.",
            tip: tips[0] || "Love is a journey, enjoy every step."
        };
    },

    detectLoveLanguage(t1, t2) {
        const languages = ["Words of Affirmation", "Acts of Service", "Receiving Gifts", "Quality Time", "Physical Touch"];
        return languages[this.state.results ? this.state.results.loveScore % 5 : 0];
    },

    detectRedFlags(score, stage) {
        if (score < 5) return [];
        const flags = [
            { icon: "ph-warning", text: "Potential for miscommunication during stress." },
            { icon: "ph-clock", text: "Differing pacing preferences." }
        ];
        return flags;
    },

    showResults() {
        this.switchView('view-analysis', 'view-results');
        const r = this.state.results;
        const d = this.state.data;
        const container = document.getElementById('view-results');

        container.innerHTML = `
            <div class="glass-panel rounded-3xl p-6 md:p-10 shadow-2xl">
                <div class="text-center mb-8">
                    <div class="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-medium tracking-wider uppercase mb-4">
                        Love Report
                    </div>
                    <h2 class="font-serif text-3xl md:text-4xl font-bold text-white mb-2">
                        ${d.name1} <span class="text-pink-400">&</span> ${d.name2}
                    </h2>
                </div>

                <div class="flex justify-center mb-10">
                    <div class="relative w-48 h-48">
                        <svg viewBox="0 0 36 36" class="w-full h-full transform -rotate-90 drop-shadow-lg">
                            <path class="text-white/10" stroke-width="2.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path class="text-pink-500" stroke-dasharray="${r.loveScore}, 100" stroke-width="2.5" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <div class="absolute inset-0 flex flex-col items-center justify-center">
                            <span class="text-5xl font-bold text-white font-serif">${r.loveScore}%</span>
                            <span class="text-sm text-white/60 uppercase tracking-wide mt-1">Match</span>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4 mb-8">
                    <div class="bg-white/5 rounded-xl p-4 text-center border border-white/5 hover:bg-white/10 transition-colors">
                        <div class="text-2xl font-bold text-violet-300 mb-1">${r.compatibilityScore}%</div>
                        <div class="text-xs text-white/50 uppercase tracking-wider">Compatibility</div>
                    </div>
                    <div class="bg-white/5 rounded-xl p-4 text-center border border-white/5 hover:bg-white/10 transition-colors">
                        <div class="text-2xl font-bold text-pink-300 mb-1">${r.passionScore}%</div>
                        <div class="text-xs text-white/50 uppercase tracking-wider">Passion</div>
                    </div>
                    <div class="bg-white/5 rounded-xl p-4 text-center border border-white/5 hover:bg-white/10 transition-colors">
                        <div class="text-2xl font-bold text-indigo-300 mb-1">${r.communicationScore}%</div>
                        <div class="text-xs text-white/50 uppercase tracking-wider">Communication</div>
                    </div>
                    <div class="bg-white/5 rounded-xl p-4 text-center border border-white/5 hover:bg-white/10 transition-colors">
                        <div class="text-2xl font-bold text-fuchsia-300 mb-1">${r.futurePotential}%</div>
                        <div class="text-xs text-white/50 uppercase tracking-wider">Future</div>
                    </div>
                </div>

                <div class="space-y-4 mb-10">
                    <div class="bg-white/5 rounded-2xl p-6 border border-white/10">
                        <h3 class="flex items-center gap-2 text-pink-300 font-semibold mb-3">
                            <i class="ph-fill ph-heart"></i> Strengths
                        </h3>
                        <ul class="space-y-2">
                            ${r.insights.strengths.map(s => `<li class="flex items-start gap-2 text-sm text-white/80"><i class="ph-bold ph-check text-pink-500 mt-0.5"></i> ${s}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="bg-white/5 rounded-2xl p-6 border border-white/10">
                        <h3 class="flex items-center gap-2 text-yellow-300 font-semibold mb-3">
                            <i class="ph-fill ph-lightbulb"></i> Tip of the Day
                        </h3>
                        <p class="text-sm text-white/80 italic">"${r.insights.tip}"</p>
                    </div>

                    <div class="bg-white/5 rounded-2xl p-6 border border-white/10">
                        <h3 class="flex items-center gap-2 text-violet-300 font-semibold mb-3">
                            <i class="ph-fill ph-translate"></i> Primary Love Language
                        </h3>
                        <p class="text-lg font-medium text-white">${r.loveLanguage}</p>
                    </div>

                    ${r.redFlags.length > 0 ? `
                    <div class="bg-red-500/10 rounded-2xl p-6 border border-red-500/20">
                        <h3 class="flex items-center gap-2 text-red-300 font-semibold mb-3">
                            <i class="ph-fill ph-flag"></i> Things to Watch
                        </h3>
                        <ul class="space-y-2">
                            ${r.redFlags.map(f => `<li class="flex items-start gap-2 text-sm text-white/80"><i class="ph ${f.icon} text-red-400 mt-0.5"></i> ${f.text}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                </div>

                <div class="flex flex-col sm:flex-row gap-4">
                    <button onclick="app.downloadPDF()" class="flex-1 py-3 px-6 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                        <i class="ph ph-download-simple"></i> Save Report
                    </button>
                    <button onclick="location.reload()" class="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-white font-semibold shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                        <i class="ph ph-arrow-counter-clockwise"></i> Try Again
                    </button>
                </div>
                
                <div class="mt-8 text-center">
                     <p class="text-xs tracking-widest uppercase text-white/30 font-medium">
                        Designed by Irrosity_Virony
                    </p>
                </div>
            </div>
        `;
    },

    async downloadPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const d = this.state.data;
        const r = this.state.results;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.setTextColor(255, 51, 102);
        doc.text("Love Compatibility Report", 105, 20, null, null, "center");

        doc.setFontSize(16);
        doc.setTextColor(45, 27, 46);
        doc.text(`${d.name1} & ${d.name2}`, 105, 30, null, null, "center");

        doc.setLineWidth(0.5);
        doc.setDrawColor(200, 200, 200);
        doc.line(20, 35, 190, 35);

        doc.setFontSize(14);
        doc.text(`Overall Match: ${r.loveScore}%`, 20, 50);

        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        doc.text(`Compatibility: ${r.compatibilityScore}%`, 20, 60);
        doc.text(`Passion: ${r.passionScore}%`, 20, 67);
        doc.text(`Communication: ${r.communicationScore}%`, 20, 74);
        doc.text(`Future Potential: ${r.futurePotential}%`, 20, 81);

        doc.setFont("helvetica", "bold");
        doc.text("Relationship Strengths:", 20, 95);
        doc.setFont("helvetica", "normal");
        let y = 102;
        r.insights.strengths.forEach(s => {
            doc.text(`• ${s}`, 25, y);
            y += 7;
        });

        doc.setFont("helvetica", "bold");
        doc.text("Tip of the Day:", 20, y + 10);
        doc.setFont("helvetica", "normal");
        const splitTip = doc.splitTextToSize(r.insights.tip, 170);
        doc.text(splitTip, 25, y + 17);

        doc.setFontSize(10);
        doc.setTextColor(150, 150, 150);
        doc.text("Designed by Irrosity_Virony", 105, 280, null, null, "center");

        doc.save("love_report.pdf");
    },

    createParticles() {
        const container = document.getElementById('particles');
        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            const size = Math.random() * 6 + 2;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.background = `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.1})`;
            p.style.left = `${Math.random() * 100}%`;
            p.style.top = `${Math.random() * 100}%`;
            p.style.animation = `float ${Math.random() * 10 + 10}s infinite linear`;
            p.style.animationDelay = `-${Math.random() * 10}s`;
            container.appendChild(p);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => app.init());
