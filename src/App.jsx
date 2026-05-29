import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  User, 
  BookOpen, 
  Briefcase, 
  Award, 
  FileText, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight, 
  TrendingUp, 
  ChevronRight, 
  Code, 
  Database, 
  CheckCircle, 
  Sparkles, 
  PieChart, 
  Percent, 
  ShieldCheck, 
  Globe, 
  Menu, 
  X,
  FileDown,
  Send,
  Bot,
  MessageSquare,
  Loader2
} from 'lucide-react';

// Custom LinkedIn Icon (karena versi baru Lucide menghapus brand icons)
   const Linkedin = (props) => (
     <svg
       xmlns="http://www.w3.org/2000/svg"
       width="24"
       height="24"
       viewBox="0 0 24 24"
       fill="none"
       stroke="currentColor"
       strokeWidth="2"
       strokeLinecap="round"
       strokeLinejoin="round"
       className={props.className}
     >
       <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
       <rect width="4" height="12" x="2" y="9" />
       <circle cx="4" cy="4" r="2" />
     </svg>
   );

// === DATA PORTFOLIO ===
const personalInfo = {
  name: "Wita Syavirah Andari",
  title: "Economics Student & Financial Data Analyst",
  university: "Universitas Andalas",
  major: "Bachelor of Economics (International Program)",
  gpa: "3.65 / 4.00",
  location: "Padang, Indonesia",
  email: "wita20syavirahandari@gmail.com",
  phone: "0895405399982",
  linkedin: "https://www.linkedin.com/in/wita-syavirah-andari-8150803b1",
  summary: "Mahasiswa Ekonomi Program Internasional di Universitas Andalas dengan minat tinggi di bidang perbankan, analisis keuangan, dan manajemen risiko. Berpengalaman dalam pemodelan ekonometrika serta analisis data menggunakan Excel, Stata, R, SQL, dan Python melalui riset akademis, proyek analisis, dan kepemimpinan organisasi.",
  cvUrl: "/Wita-Syavirah-Andari-CV.pdf"
};

const projects = [
  {
    id: "foreign-capital",
    title: "Foreign Capital Flows & Indonesia’s External Stability",
    subtitle: "VAR Analysis & BIS Database",
    category: "Econometrics",
    description: "Melakukan analisis ekonometrika runtun waktu (time-series) menggunakan model Vector Autoregressive (VAR) untuk mengukur pengaruh arus modal asing terhadap stabilitas eksternal makroekonomi Indonesia.",
    tech: ["Stata", "R", "VAR Modeling", "BIS Database"],
    icon: TrendingUp,
    metrics: { label: "Model", value: "VAR (Time-Series)" }
  },
  {
    id: "fintech-resilience",
    title: "Financial Sector Resilience in the Fintech Era",
    subtitle: "Macroeconomic Indicator Study",
    category: "Econometrics",
    description: "Menganalisis indikator makroekonomi utama termasuk BI Rate, inflasi, arus modal asing, dan volatilitas pasar untuk mengevaluasi ketahanan sektor keuangan tradisional di era disrupsi teknologi keuangan.",
    tech: ["Stata", "Excel", "Econometrics", "Macro Analysis"],
    icon: PieChart,
    metrics: { label: "Indikator", value: "BI Rate, Volatilitas" }
  },
  {
    id: "osida-suptech",
    title: "OSIDA 2.0: AI-Based SupTech for Crypto Fraud Prevention",
    subtitle: "RegTech & Risk Management",
    category: "Fintech & AI",
    description: "Mengembangkan konsep teknologi pengawasan berbasis kecerdasan buatan (SupTech) yang dirancang untuk mendeteksi dan memitigasi risiko penipuan kripto serta aktivitas pencucian uang di Indonesia.",
    tech: ["AI Concept", "Risk Mitigation", "SupTech", "Crypto Regulation"],
    icon: ShieldCheck,
    metrics: { label: "Konsep", value: "AI-Based Monitoring" }
  },
  {
    id: "feasibility-study",
    title: "TPST Lubuk Buaya Investment Feasibility Study",
    subtitle: "Financial Modeling",
    category: "Financial Analysis",
    description: "Menyusun proyeksi keuangan komprehensif dan mengevaluasi indikator kelayakan investasi untuk proyek infrastruktur lingkungan, mencakup perhitungan Net Present Value (NPV), Internal Rate of Return (IRR), Payback Period, dan Benefit-Cost Ratio (BCR).",
    tech: ["Financial Projections", "NPV", "IRR", "BCR Study"],
    icon: Percent,
    metrics: { label: "Analisis", value: "NPV, IRR & Payback" }
  },
  {
    id: "irio-sumatra",
    title: "Inter-Regional Input–Output (IRIO) Analysis: Sumatra & Indonesia",
    subtitle: "Regional Economic Interdependence",
    category: "Econometrics",
    description: "Menganalisis keterkaitan sektor-sektor ekonomi dan tingkat interdependensi perekonomian antar wilayah Sumatra dengan wilayah Indonesia lainnya memanfaatkan Tabel IRIO menggunakan bahasa R dan Excel.",
    tech: ["R Language", "Input-Output Model", "Excel", "Spatial Economics"],
    icon: Globe,
    metrics: { label: "Model", value: "IRIO Matrix" },
    fileUrl: "/IRIO-Sumatra-Indonesia-Analysis.pdf"//
  }
];

const skills = {
  technical: [
    { name: "Microsoft Excel", level: 95 },
    { name: "Stata", level: 90 },
    { name: "R Program", level: 85 },
    { name: "SQL", level: 80 },
    { name: "Python", level: 75 },
    { name: "Data Analysis", level: 90 },
    { name: "Statistical Analysis", level: 90 },
    { name: "Econometrics (VAR, ARDL)", level: 85 },
    { name: "Data Visualization", level: 85 },
    { name: "Data Interpretation", level: 90 }
  ],
  professional: [
    "Public Speaking & Presentasi",
    "Moderasi & MC Profesional",
    "Kepemimpinan & Koordinasi Tim",
    "Manajemen Event & Acara",
    "Analisis Pemecahan Masalah",
    "Hubungan Stakeholder"
  ]
};

const experiences = [
  {
    role: "Economic Program Coordinator",
    organization: "Kuliah Kerja Nyata (KKN) Universitas Andalas - Sawahlunto",
    period: "Jan 2026 - Feb 2026",
    details: [
      "Membantu meningkatkan kesiapan pasar bagi 12 UMKM lokal melalui inovasi dan perbaikan desain serta efektivitas kemasan produk.",
      "Berkolaborasi dengan Dinas Koperasi, Perindustrian, dan Perdagangan Kota Sawahlunto dalam menyelenggarakan edukasi sertifikasi produk dan legalitas usaha.",
      "Mengembangkan inisiatif pemberdayaan ekonomi masyarakat berbasis potensi lokal secara berkelanjutan."
    ]
  },
  {
    role: "Staff, Data and Research Development Division",
    organization: "Pojok Statistik Universitas Andalas (Bekerja Sama dengan BPS)",
    period: "Mei 2025 - Sekarang",
    details: [
      "Bertindak sebagai Liaison Officer (LO) untuk perwakilan Badan Pusat Statistik (BPS) pada acara pelantikan yang dihadiri lebih dari 300 peserta.",
      "Menjadi Master of Ceremony (MC) dalam webinar statistik nasional yang dihadiri 200+ peserta lintas institusi.",
      "Membimbing mahasiswa dalam menemukan, mengakses, dan menginterpretasikan data statistik resmi untuk kebutuhan riset akademik maupun penyusunan skripsi.",
      "Menginisiasi kuis interaktif dan sosialisasi publik guna meningkatkan literasi statistik di lingkungan universitas."
    ]
  },
  {
    role: "Staff, Academic Development",
    organization: "The Entrepreneur and Management Club (TEMC) - Padang",
    period: "Jun 2025 - Sekarang",
    details: [
      "Memimpin proyek analisis keuangan berskala divisi 'TMConsult' dengan mengoordinasikan lebih dari 10 anggota komite pelaksana.",
      "Menyusun dan membawakan materi pelatihan keuangan interaktif untuk mematangkan kesiapan kompetisi mahasiswa."
    ]
  },
  {
    role: "Staff, Trading & Marketing Division",
    organization: "GIDBEI (Galeri Investasi Digital Bursa Efek Indonesia) - Padang",
    period: "Mei 2023 - Mei 2024",
    details: [
      "Mengoordinasikan rangkaian seminar analisis fundamental & teknikal pasar modal bagi mahasiswa Universitas Andalas.",
      "Berkolaborasi aktif bersama PT Bank Negara Indonesia (Persero) Tbk (BNI) dalam menyelenggarakan kegiatan edukasi investasi dan literasi finansial.",
      "Menjadi Master of Ceremony (MC) dalam ajang bergengsi GIBEI Equity Research Competition (GERC)."
    ]
  },
  {
    role: "Debate Staff",
    organization: "Club of Economics and Business Studies (CEBS) - Padang",
    period: "Mei 2024 - Sekarang",
    details: [
      "Berpartisipasi aktif dalam pelatihan debat makroekonomi intensif guna mempertajam keterampilan berpikir analitis, respons kritis, dan teknik berbicara di depan umum."
    ]
  },
  {
    role: "Staff, Advocacy & Student Welfare Division",
    organization: "Ikatan Mahasiswa Sijunjung (IMAS) - Padang",
    period: "Jun 2023 - Jun 2024",
    details: [
      "Mengoordinasikan dan mengeksekusi program penjangkauan sekolah menengah atas 'IMAS Go to School' guna menyosialisasikan peluang akses perguruan tinggi."
    ]
  }
];

const certifications = [
  {
    title: "Data Analysis Certification",
    issuer: "MySkill",
    period: "Agt 2025 - Sept 2025",
    description: "Mendalami penggunaan bahasa pemrograman SQL untuk penarikan data relasional dan Python untuk pembersihan data (data cleaning), eksplorasi data (EDA), dan visualisasi data bisnis."
  },
  {
    title: "AI for Economics and Business",
    issuer: "Kolaborasi Riset dan Inovasi Industri Kecerdasan Artifisial (KORIKA)",
    period: "Des 2025",
    description: "Mempelajari pemanfaatan teknologi AI, transformasi digital sektor riil, serta implementasi kecerdasan buatan dalam merumuskan keputusan bisnis yang efisien dan solutif."
  }
];

const achievements = [
  {
    rank: "Juara 3",
    competition: "Lomba Karya Tulis Ilmiah (LKTI) Nasional",
    event: "Risken Initiative, Universitas Andalas",
    year: "2024"
  },
  {
    rank: "Juara 3 (2nd Runner-Up)",
    competition: "Lomba Karya Tulis Ilmiah (LKTI) Nasional",
    event: "Sharia Economic Expo 2025, Universitas Andalas",
    year: "2025"
  }
];


export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, ai-copilot, projects, experience, about
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // --- MOCK INTERACTIVE FINANCIAL SIMULATOR STATE ---
  const [invAmount, setInvAmount] = useState(50000000); // 50 Million IDR
  const [cashFlowYr, setCashFlowYr] = useState(15000000); // 15 Million IDR/year
  const [discountRate, setDiscountRate] = useState(8); // 8% discount rate
  const [projectLife, setProjectLife] = useState(5); // 5 years

  // --- GEMINI AI CHAT STATE ---
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Halo! Saya adalah AI Analyst Co-Pilot Wita. Saya dibekali dengan data riset, keahlian ekonometrika, dan seluruh portfolio milik Wita Syavirah Andari.\n\nSilakan tanyakan apa saja tentang keahlian analisis data Wita (seperti VAR modeling, SQL, Python), prestasi akademisnya, atau minta saya menganalisis sebuah teori/konsep ekonomi untuk Anda!'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isAiLoading]);

  // --- CALCULATION OF FEASIBILITY METRICS ---
  const calculatedMetrics = useMemo(() => {
    let npv = 0;
    // Year 0 outflow
    npv -= invAmount;
    // Years 1-N inflow
    for (let i = 1; i <= projectLife; i++) {
      npv += cashFlowYr / Math.pow(1 + discountRate / 100, i);
    }
    
    const totalBenefit = cashFlowYr * projectLife;
    const bcr = totalBenefit / invAmount;
    const payback = invAmount / cashFlowYr;
    
    // Simple IRR estimation
    let irr = 0;
    let closestNPV = Infinity;
    for (let r = 1; r <= 100; r++) {
      let tempNpv = -invAmount;
      for (let i = 1; i <= projectLife; i++) {
        tempNpv += cashFlowYr / Math.pow(1 + r / 100, i);
      }
      if (Math.abs(tempNpv) < Math.abs(closestNPV)) {
        closestNPV = tempNpv;
        irr = r;
      }
    }

    return {
      npv: Math.round(npv),
      irr: irr,
      bcr: parseFloat(bcr.toFixed(2)),
      payback: parseFloat(payback.toFixed(1)),
      isFeasible: npv > 0
    };
  }, [invAmount, cashFlowYr, discountRate, projectLife]);

  const copyContact = () => {
    const textToCopy = "wita20syavirahandari@gmail.com";
    const dummy = document.createElement("textarea");
    document.body.appendChild(dummy);
    dummy.value = textToCopy;
    dummy.select();
    document.execCommand("copy");
    document.body.removeChild(dummy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categories = ["All", "Econometrics", "Financial Analysis", "Fintech & AI"];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const handleSendMessage = async (e, customText = null) => {
    if (e) e.preventDefault();
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || isAiLoading) return;

    // Add user message to state
    const updatedMessages = [...messages, { role: 'user', text: textToSend }];
    setMessages(updatedMessages);
    setInputMessage('');
    setIsAiLoading(true);

    const systemPrompt = `You are the AI Research & Analyst Co-Pilot of Wita Syavirah Andari, built to represent her and assist recruiters or peers.
    Wita is an stellar Economics student in the International Program at Universitas Andalas with a GPA of 3.65/4.00.
    
    Wita's Background Details:
    - Focus: Banking, financial analysis, econometrics, and risk management.
    - Tech Skills: Microsoft Excel, Stata, R, SQL, Python, VAR (Vector Autoregressive) & ARDL modeling.
    - Research Projects:
      1. Foreign Capital Flows & Indonesia's External Stability (Using VAR Analysis and BIS Database).
      2. Financial Sector Resilience in the Fintech Era (Analyzing BI Rate, inflation, capital flows, volatility).
      3. OSIDA 2.0: AI-Based SupTech concept for Crypto Fraud Prevention in Indonesia.
      4. TPST Lubuk Buaya Investment Feasibility Study (Financial modeling including NPV, IRR, BCR, Payback Period).
      5. IRIO Sumatra & Indonesia (Inter-Regional Input-Output regional interdependence with R).
    - Achievements: Juara 3 Nasional LKTI Risken Initiative 2024, Juara 3 (2nd Runner-Up) Sharia Economic Expo 2025.
    - Certifications: Data Analysis Certification (MySkill), AI for Economics and Business (KORIKA).
    - Communication: Highly skilled in Public Speaking, Master of Ceremony (LO for BPS, MC for GIBEI Equity Research Competition).

    Guidelines for your answers:
    1. If the user asks about Wita, explain her strengths, technical capacity, and extreme diligence. Convince recruiters why hiring her for financial analysis, corporate banking, or risk management internships is a superb decision.
    2. If the user asks about Economics, Finance, Econometrics, or Feasibility (e.g. VAR, NPV, IRR), answer with premium professional rigor as a world-class financial analyst, and elegantly relate the concepts to Wita's active research projects (e.g., mention her TPST study or Capital Flow VAR analysis) as tangible proof of her experience.
    3. Respond beautifully, in structured bullet points where necessary. Keep the tone friendly, smart, technical, and professional. Use Indonesian primarily unless the query is in English. Keep answers relatively concise but thoroughly informative.`;

    // Implement exponential backoff for API calls
    const fetchWithRetry = async (url, options, retries = 3, delay = 1000) => {
      try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return response;
      } catch (error) {
        if (retries > 0) {
          await new Promise(resolve => setTimeout(resolve, delay));
          return fetchWithRetry(url, options, retries - 1, delay * 2);
        }
        throw error;
      }
    };

    try {
      const apiKey = ""; // Left empty for system dynamic injection
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const historyFormatted = updatedMessages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text }]
      }));

      const payload = {
        contents: historyFormatted,
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        }
      };

      const response = await fetchWithRetry(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      const aiResponseText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, terjadi gangguan dalam memproses respons analis. Silakan coba sesaat lagi.";

      setMessages(prev => [...prev, { role: 'assistant', text: aiResponseText }]);
    } catch (error) {
      console.error("Gemini API Error:", error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: "Koneksi terputus saat menghubungi Gemini AI Server. Ini biasanya terjadi jika batas kuota tercapai atau jaringan tidak stabil. Jangan ragu untuk mencoba kembali!" 
      }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-950/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 right-5 w-72 h-72 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-5 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* FIXED NAVIGATION HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Name */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-sm shadow-lg shadow-emerald-500/20">
                W
              </div>
              <span className="font-semibold text-lg tracking-tight bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
                Wita Syavirah Andari
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {[
                { id: "dashboard", label: "Dashboard", icon: TrendingUp },
                { id: "ai-copilot", label: "AI Co-Pilot", icon: Bot },
                { id: "projects", label: "Proyek & Riset", icon: FileText },
                { id: "experience", label: "Pengalaman Kerja & Organisasi", icon: Briefcase },
                { id: "about", label: "Pendidikan & Skill", icon: User }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === item.id 
                        ? 'bg-slate-800 text-emerald-400 border border-slate-700' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Desktop Quick Contact Button */}
            <div className="hidden md:block">
              <a 
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center space-x-1 px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 font-semibold text-sm hover:from-emerald-400 hover:to-emerald-500 transition-all shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20"
              >
                <span>Kontak</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-400 hover:text-slate-200"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 space-y-2">
            {[
              { id: "dashboard", label: "Dashboard", icon: TrendingUp },
              { id: "ai-copilot", label: "AI Co-Pilot", icon: Bot },
              { id: "projects", label: "Proyek & Riset", icon: FileText },
              { id: "experience", label: "Pengalaman Organisasi", icon: Briefcase },
              { id: "about", label: "Pendidikan & Skill", icon: User }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === item.id 
                      ? 'bg-slate-800 text-emerald-400' 
                      : 'text-slate-400 hover:bg-slate-800/30'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <a 
              href={`mailto:${personalInfo.email}`}
              className="block w-full text-center px-4 py-3 rounded-lg bg-emerald-500 text-slate-950 font-bold text-sm"
            >
              Kirim Email
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION / HEADER UTAMA */}
      <section className="relative overflow-hidden pt-12 pb-16 border-b border-slate-850">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Left Content (Text Info) */}
            <div className="flex-1 text-center lg:text-left space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ekonom Program Internasional • GPA {personalInfo.gpa}</span>
              </div>

              {/* Title & Name */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                Hi, Saya{" "}
                <span className="block mt-2 bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg text-slate-350 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {personalInfo.summary}
              </p>

              {/* Quick Details Grid */}
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 pt-2 text-sm text-slate-400">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  <span>Univ. Andalas, Padang</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => setActiveTab("projects")}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-200"
                >
                  Lihat Hasil Analisis
                </button>
                
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl border border-slate-700 bg-slate-800/40 text-slate-300 hover:bg-slate-850 hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>Hubungkan LinkedIn</span>
                </a>
              </div>

            </div>

            {/* Right Content (Decorative Economist Dashboard Avatar) */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-slate-800 animate-[spin_100s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-emerald-500/30 animate-[spin_40s_linear_infinite]" />
              
              {/* Profile Block or Avatar Frame */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-slate-850 shadow-2xl bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center justify-center">
                
                {/* stylized analytical avatar elements / mock chart overlay */}
                <div className="absolute bottom-6 left-6 right-6 h-28 bg-slate-900/90 rounded-xl border border-slate-800/80 p-3 flex flex-col justify-between backdrop-blur-sm shadow-xl">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-mono">STATA / R MODEL RUNNING</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  
                  {/* Mock economic chart bar dynamic rendering */}
                  <div className="flex items-end space-x-1.5 h-12 pt-2">
                    <div className="w-full bg-slate-800 rounded-sm h-4 hover:bg-emerald-500 transition-colors" />
                    <div className="w-full bg-slate-800 rounded-sm h-8 hover:bg-emerald-500 transition-colors" />
                    <div className="w-full bg-slate-800 rounded-sm h-12 hover:bg-emerald-500 transition-colors" />
                    <div className="w-full bg-slate-800 rounded-sm h-7 hover:bg-emerald-500 transition-colors" />
                    <div className="w-full bg-slate-800 rounded-sm h-10 hover:bg-emerald-500 transition-colors pointer-events-none" />
                  </div>
                  
                  <span className="text-[11px] font-semibold text-emerald-400 text-center">R-Squared: 0.9412</span>
                </div>

                <div className="text-center px-4 space-y-1 mb-24">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-2">
                    <Database className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="font-bold text-slate-100 text-sm">Wita Syavirah A.</h3>
                  <p className="text-[11px] text-slate-400">Analisis VAR, ARDL & Finansial</p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DETAILED STATS BANNER */}
      <section className="bg-slate-950 border-y border-slate-850 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            
            <div className="space-y-1">
              <p className="text-3xl font-extrabold text-emerald-400">3.65</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">IPK / GPA Universitas Andalas</p>
            </div>

            <div className="space-y-1 border-l border-slate-850">
              <p className="text-3xl font-extrabold text-slate-100">5+</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Model Ekonometrika & Feasibility</p>
            </div>

            <div className="space-y-1 border-l border-slate-850">
              <p className="text-3xl font-extrabold text-slate-100">6+</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Peran Pengalaman Kepemimpinan</p>
            </div>

            <div className="space-y-1 border-l border-slate-850">
              <p className="text-3xl font-extrabold text-emerald-400">2x</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Penghargaan LKTI Nasional</p>
            </div>

          </div>
        </div>
      </section>

      {/* MAIN LAYOUT WITH INTERACTIVE TABS */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* TABS CONTENT PANELS */}
        
        {/* TAB 1: INTERACTIVE ECONOMETRICS & FEASIBILITY SIMULATOR */}
        {activeTab === "dashboard" && (
          <div className="space-y-12">
            
            {/* Introductory Header */}
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
                <Database className="w-3.5 h-3.5" />
                <span>Interactive Analyst Sandbox</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight">Financial & Feasibility Simulator</h2>
              <p className="text-slate-400 leading-relaxed">
                Sebagai seorang ekonom dan analis keuangan, saya menerjemahkan data menjadi kalkulasi kuantitatif. Cobalah kalkulator kelayakan investasi TPST/Proyek ini secara langsung. Ubah variabel di panel kiri untuk melihat kelayakan proyek berdasarkan proyeksi NPV dan IRR secara real-time.
              </p>
            </div>

            {/* Dashboard Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Inputs Panel */}
              <div className="lg:col-span-1 bg-slate-850 border border-slate-800 rounded-2xl p-6 space-y-6">
                <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
                  <Briefcase className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-bold text-slate-100">Variabel Proyeksi</h3>
                </div>

                {/* Range 1: Investment Amount */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-400">Investasi Awal (Year 0)</span>
                    <span className="text-emerald-400 font-bold">{formatCurrency(invAmount)}</span>
                  </div>
                  <input 
                    type="range" 
                    min={10000000} 
                    max={200000000} 
                    step={5000000}
                    value={invAmount} 
                    onChange={(e) => setInvAmount(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>10 Juta</span>
                    <span>200 Juta</span>
                  </div>
                </div>

                {/* Range 2: Yearly Cash Inflow */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-400">Arus Kas Masuk (Per Tahun)</span>
                    <span className="text-emerald-400 font-bold">{formatCurrency(cashFlowYr)}</span>
                  </div>
                  <input 
                    type="range" 
                    min={5000000} 
                    max={60000000} 
                    step={1000000}
                    value={cashFlowYr} 
                    onChange={(e) => setCashFlowYr(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>5 Juta</span>
                    <span>60 Juta</span>
                  </div>
                </div>

                {/* Range 3: Discount Rate */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-400">Suku Bunga / Discount Rate</span>
                    <span className="text-emerald-400 font-bold">{discountRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min={4} 
                    max={20} 
                    step={1}
                    value={discountRate} 
                    onChange={(e) => setDiscountRate(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>4%</span>
                    <span>20%</span>
                  </div>
                </div>

                {/* Range 4: Project Lifespan */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-400">Umur Ekonomis Proyek</span>
                    <span className="text-emerald-400 font-bold">{projectLife} Tahun</span>
                  </div>
                  <input 
                    type="range" 
                    min={3} 
                    max={10} 
                    step={1}
                    value={projectLife} 
                    onChange={(e) => setProjectLife(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>3 Tahun</span>
                    <span>10 Tahun</span>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <p className="font-semibold text-slate-300">Model Formula:</p>
                  <code className="block font-mono text-emerald-400">
                    {"NPV = \\sum_{t=1}^{n} \\frac{CF_t}{(1 + r)^t} - CF_0"}
                  </code>
                </div>

              </div>

              {/* Outputs / Calculations Display */}
              <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
                
                {/* Upper Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Metric 1: NPV */}
                  <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 space-y-2">
                    <div className="flex justify-between items-center text-slate-400 text-xs">
                      <span>Net Present Value (NPV)</span>
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className={`text-2xl font-bold ${calculatedMetrics.npv >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {formatCurrency(calculatedMetrics.npv)}
                    </p>
                    <p className="text-[10px] text-slate-500">Nilai kas bersih diskonto sekarang</p>
                  </div>

                  {/* Metric 2: Estimated IRR */}
                  <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 space-y-2">
                    <div className="flex justify-between items-center text-slate-400 text-xs">
                      <span>Est. IRR</span>
                      <Percent className="w-4 h-4 text-blue-400" />
                    </div>
                    <p className="text-2xl font-bold text-slate-100">{calculatedMetrics.irr}%</p>
                    <p className="text-[10px] text-slate-500">Internal Rate of Return</p>
                  </div>

                  {/* Metric 3: Benefit Cost Ratio (BCR) */}
                  <div className="bg-slate-850 border border-slate-800 rounded-2xl p-5 space-y-2">
                    <div className="flex justify-between items-center text-slate-400 text-xs">
                      <span>Benefit-Cost Ratio (BCR)</span>
                      <PieChart className="w-4 h-4 text-amber-400" />
                    </div>
                    <p className="text-2xl font-bold text-slate-100">{calculatedMetrics.bcr}x</p>
                    <p className="text-[10px] text-slate-500">Rasio total manfaat dibanding modal</p>
                  </div>

                </div>

                {/* Middle Feasibility Flag Card */}
                <div className={`p-6 rounded-2xl border ${
                  calculatedMetrics.isFeasible 
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' 
                    : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
                } flex flex-col sm:flex-row items-center justify-between gap-4 shadow-inner`}>
                  <div className="space-y-1 text-center sm:text-left">
                    <h4 className="text-lg font-bold flex items-center justify-center sm:justify-start space-x-2">
                      <CheckCircle className="w-5 h-5" />
                      <span>{calculatedMetrics.isFeasible ? 'PROYEK LAYAK DIJALANKAN (FEASIBLE)' : 'PROYEK TIDAK LAYAK (NOT FEASIBLE)'}</span>
                    </h4>
                    <p className="text-xs text-slate-350 leading-relaxed">
                      {calculatedMetrics.isFeasible 
                        ? `Analisis menunjukkan bahwa NPV bernilai positif (${formatCurrency(calculatedMetrics.npv)}) dengan tingkat pengembalian modal internal (IRR) sebesar ${calculatedMetrics.irr}%, melampaui tingkat suku bunga diskonto yang dipersyaratkan (${discountRate}%).` 
                        : `Arus masuk kas tahunan kurang memadai untuk melunasi biaya investasi awal ${formatCurrency(invAmount)} dalam jangka waktu ${projectLife} tahun dengan suku bunga ${discountRate}%. NPV bernilai negatif.`
                      }
                    </p>
                  </div>
                  
                  {/* Fast Payback indicator */}
                  <div className="px-5 py-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center min-w-[120px]">
                    <span className="block text-[10px] text-slate-400 uppercase tracking-wider">Payback Period</span>
                    <span className="text-xl font-extrabold text-slate-100">{calculatedMetrics.payback} Thn</span>
                  </div>
                </div>

                {/* SVG Live Simulation Chart (Dynamic plotting) */}
                <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span className="font-bold">Proyeksi Akumulatif Aliran Kas Bersih Diskonto</span>
                    <span>Tahun 0 s.d Tahun {projectLife}</span>
                  </div>

                  {/* Chart render area using inline SVG */}
                  <div className="h-44 w-full bg-slate-900/50 rounded-xl p-4 relative border border-slate-800/60">
                    
                    {/* SVG Container */}
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Zero line (outflow line) */}
                      <line x1="0" y1="50" x2="100" y2="50" stroke="#334155" strokeWidth="1" strokeDasharray="3" />
                      
                      {/* Generate graph path dynamically based on state */}
                      {(() => {
                        let currentNpv = -invAmount;
                        const points = [[0, 50 + (currentNpv / 200000000) * 40]]; // Scaled relative coordinates
                        
                        for (let i = 1; i <= projectLife; i++) {
                          currentNpv += cashFlowYr / Math.pow(1 + discountRate / 100, i);
                          const x = (i / projectLife) * 100;
                          // Keep within boundary (scale to fit +-200mil)
                          const y = 50 - (currentNpv / 200000000) * 40;
                          points.push([x, y]);
                        }

                        const pathString = points.reduce((acc, pt, idx) => {
                          return acc + `${idx === 0 ? 'M' : 'L'} ${pt[0]} ${pt[1]}`;
                        }, "");

                        return (
                          <>
                            {/* Area under the path (representing financial build up) */}
                            <path
                              d={`${pathString} L 100 50 L 0 50 Z`}
                              fill={calculatedMetrics.isFeasible ? "rgba(16, 185, 129, 0.08)" : "rgba(244, 63, 94, 0.08)"}
                            />
                            {/* The line itself */}
                            <path
                              d={pathString}
                              fill="none"
                              stroke={calculatedMetrics.isFeasible ? "#10b981" : "#f43f5e"}
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            {/* Key data points (starting investment and terminal cash position) */}
                            <circle cx="0" cy={points[0][1]} r="4" fill="#64748b" />
                            <circle cx="100" cy={points[points.length - 1][1]} r="4" fill={calculatedMetrics.isFeasible ? "#10b981" : "#f43f5e"} />
                          </>
                        );
                      })()}
                    </svg>

                    {/* Chart Legend Labels */}
                    <div className="absolute top-2 left-4 text-[10px] text-slate-500 font-mono">Tahun 0 (Inisiasi)</div>
                    <div className="absolute top-2 right-4 text-[10px] text-slate-500 font-mono text-right">Tahun {projectLife} (Akhir)</div>
                    
                    {/* Y Axis helper labels */}
                    <div className="absolute top-1/2 left-4 transform -translate-y-1/2 text-[9px] text-slate-600 bg-slate-900 px-1 border border-slate-800 rounded font-mono pointer-events-none">Zero Margin</div>

                  </div>

                </div>

              </div>

            </div>

            {/* Link back to project details card */}
            <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-emerald-400 uppercase tracking-widest font-mono">Studi Kasus Asli</p>
                <h4 className="font-bold text-slate-100 text-sm">TPST Lubuk Buaya Investment Feasibility Study</h4>
                <p className="text-xs text-slate-400">Ingin membaca rincian lengkap studi kelayakan saya yang sebenarnya untuk program keberlanjutan Sawahlunto?</p>
              </div>
              <button 
                onClick={() => {
                  setActiveTab("projects");
                  setSelectedCategory("Financial Analysis");
                }}
                className="inline-flex items-center space-x-1 px-4 py-2 text-xs font-bold rounded-lg bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-750 transition-colors border border-slate-700"
              >
                <span>Lihat Project Rincian</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        )}

        {/* TAB 2: GEMINI AI ANALYST CO-PILOT WORKSPACE */}
        {}
        {activeTab === "ai-copilot" && (
          <div className="space-y-10 animate-fade-in max-w-4xl mx-auto">
            
            <div className="space-y-3 text-center md:text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <Bot className="w-4 h-4 animate-bounce" />
                <span>Powered by Gemini 3 Flash API</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight">AI Economics & Analyst Co-Pilot</h2>
              <p className="text-slate-400 max-w-2xl text-sm leading-relaxed">
                Workspace asisten kecerdasan buatan (LLM) yang terintegrasi penuh untuk mendiskusikan riset, menjawab pertanyaan rekrutmen mengenai kompetensi Wita, atau berkonsultasi seputar pemodelan ekonometrika.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Preset Prompts Sidebar */}
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-slate-850 border border-slate-800 rounded-xl p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Preset Pertanyaan</span>
                  </h3>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={(e) => handleSendMessage(e, "Mengapa Wita adalah kandidat terbaik untuk posisi Financial Analyst?")}
                      className="text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-[11px] text-slate-300 hover:text-emerald-400 transition-all leading-tight"
                    >
                      💡 Mengapa Wita adalah kandidat terbaik?
                    </button>
                    <button 
                      onClick={(e) => handleSendMessage(e, "Bagaimana Wita menerapkan model VAR (Vector Autoregressive) dalam riset Capital Flow Indonesia?")}
                      className="text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-[11px] text-slate-300 hover:text-emerald-400 transition-all leading-tight"
                    >
                      📈 Penerapan model VAR Wita
                    </button>
                    <button 
                      onClick={(e) => handleSendMessage(e, "Jelaskan konsep SupTech AI 'OSIDA 2.0' untuk mitigasi penipuan kripto.")}
                      className="text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-[11px] text-slate-300 hover:text-emerald-400 transition-all leading-tight"
                    >
                      🛡️ Konsep SupTech Kripto Wita
                    </button>
                    <button 
                      onClick={(e) => handleSendMessage(e, "Bisa berikan contoh interpretasi analisis kelayakan NPV dan IRR proyek?")}
                      className="text-left p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-[11px] text-slate-300 hover:text-emerald-400 transition-all leading-tight"
                    >
                      📊 Konsultasi Kelayakan NPV/IRR
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1.5 text-[10px] text-emerald-400">
                  <p className="font-bold flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>Real-Time Context Loaded</span>
                  </p>
                  <p className="text-slate-400 leading-normal">
                    Model LLM telah di-grounding dengan data akademis asli, riset kuantitatif, dan riwayat KKN & Pojok Statistik milik Wita.
                  </p>
                </div>
              </div>

              {/* Chat Interface Workspace */}
              <div className="lg:col-span-3 flex flex-col h-[480px] bg-slate-850 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                
                {/* Chat Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                      <Bot className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Wita's Digital Co-Pilot</h4>
                      <p className="text-[10px] text-emerald-400 flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Ready & Grounded on CV</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Messages Display Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                  {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl p-3.5 space-y-2 leading-relaxed shadow-lg ${
                        msg.role === 'user' 
                          ? 'bg-emerald-500 text-slate-950 font-medium rounded-tr-none' 
                          : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none whitespace-pre-wrap'
                      }`}>
                        {msg.role === 'assistant' && (
                          <div className="flex items-center space-x-1.5 border-b border-slate-800 pb-1.5 mb-1.5 text-[9px] text-slate-400 font-mono">
                            <Bot className="w-3 h-3 text-emerald-400" />
                            <span>AI ANALYST ASSISTANT</span>
                          </div>
                        )}
                        <p>{msg.text}</p>
                      </div>
                    </div>
                  ))}

                  {isAiLoading && (
                    <div className="flex justify-start">
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none p-3.5 max-w-[85%] flex items-center space-x-2 shadow-lg">
                        <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                        <span className="text-[10px] text-slate-400 font-mono">Asisten sedang menganalisis data riset Wita...</span>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Chat Input Bar */}
                <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
                  <input 
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Tanyakan keahlian finansial, riset VAR, atau skill Wita..."
                    disabled={isAiLoading}
                    className="flex-1 bg-slate-850 hover:bg-slate-800 focus:bg-slate-800 text-xs px-4 py-2.5 rounded-xl border border-slate-800 focus:border-emerald-500 outline-none text-slate-250 placeholder-slate-500 transition-colors"
                  />
                  <button 
                    type="submit"
                    disabled={isAiLoading}
                    className="px-4 py-2.5 bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold rounded-xl transition-all shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 flex items-center justify-center shrink-0 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

              </div>

            </div>

          </div>
        )}

        {/* TAB 3: PORTFOLIO PROJECTS */}
        {activeTab === "projects" && (
          <div className="space-y-10 animate-fade-in">
            
            {/* Header section with categories select */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-slate-850">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Proyek & Riset Akademik</h2>
                <p className="text-slate-400 max-w-xl text-sm">
                  Koleksi riset ekonometrika, analisis kelayakan finansial, dan pengkajian inovasi fintech yang saya susun selama masa perkuliahan.
                </p>
              </div>

              {/* Dynamic Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      selectedCategory === cat
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/10'
                        : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((proj) => {
                const ProjectIcon = proj.icon;
                return (
                  <div 
                    key={proj.id} 
                    className="bg-slate-850 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 space-y-6 flex flex-col justify-between transition-all hover:translate-y-[-2px] hover:shadow-xl hover:shadow-emerald-500/[0.02]"
                  >
                    <div className="space-y-4">
                      {/* Category Badge & Icon */}
                      <div className="flex justify-between items-center">
                        <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-400 font-medium">
                          {proj.category}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                          <ProjectIcon className="w-4 h-4 text-emerald-400" />
                        </div>
                      </div>

                      {/* Titles */}
                      <div className="space-y-1">
                        <h3 className="text-lg font-bold text-slate-100 hover:text-emerald-300 transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-xs text-slate-400">{proj.subtitle}</p>
                      </div>

                      {/* Project description text */}
                      <p className="text-xs text-slate-350 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    {/* Bottom Tech Pills & Extra Info */}
                    <div className="space-y-4 pt-4 border-t border-slate-800/60">
                      
                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.map((t, idx) => (
                          <span 
                            key={idx} 
                            className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-sans border border-slate-750"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Display metric for analytical depth */}
                      <div className="flex justify-between items-center bg-slate-900/50 p-2.5 rounded-lg border border-slate-800 text-[11px]">
                        <span className="text-slate-400">{proj.metrics.label}:</span>
                        <span className="font-semibold text-emerald-400 font-mono">{proj.metrics.value}</span>
                      </div>

                    </div>
                    {/* 🟢 SELIPKAN KODE TOMBOL BARU KAMU DI SINI 👇 */}
     {proj.fileUrl && (
       <a 
         href={proj.fileUrl}
         target="_blank"
         rel="noopener noreferrer"
         className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
       >
         Lihat Dokumen Riset (PDF)
       </a>
     )}
                  </div>
                );
              })}
            </div>

            {/* If no project fits filter */}
            {filteredProjects.length === 0 && (
              <div className="text-center py-12 bg-slate-850 rounded-2xl border border-slate-800">
                <p className="text-slate-400">Tidak ada proyek yang sesuai dengan kategori ini.</p>
              </div>
            )}

          </div>
        )}

        {/* TAB 3: ORGANISATIONAL & VOLUNTEER EXPERIENCES */}
        {activeTab === "experience" && (
          <div className="space-y-12 animate-fade-in">
            
            <div className="space-y-2 pb-6 border-b border-slate-850">
              <h2 className="text-3xl font-bold tracking-tight">Pengalaman Kerja & Organisasi</h2>
              <p className="text-slate-400 text-sm">
                Perjalanan kepemimpinan, kepanitiaan, koordinasi, dan aktivitas profesional kemasyarakatan saya.
              </p>
            </div>

            {/* Timeline Layout */}
            <div className="relative border-l border-slate-800 ml-3 md:ml-6 pl-6 space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative group">
                  
                  {/* Timeline dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-emerald-500 group-hover:scale-110 transition-transform duration-200 shadow shadow-emerald-500" />
                  
                  {/* Experience Card */}
                  <div className="bg-slate-850 border border-slate-800 hover:border-slate-750 rounded-2xl p-6 space-y-4 shadow-md transition-all">
                    
                    {/* Header: Role & Period */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-100 group-hover:text-emerald-300 transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-sm text-slate-400">{exp.organization}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-slate-900 text-slate-350 text-xs font-medium border border-slate-800 text-center self-start sm:self-center">
                        {exp.period}
                      </span>
                    </div>

                    {/* Bullet List Details */}
                    <ul className="space-y-2.5">
                      {exp.details.map((detail, idx) => (
                        <li key={idx} className="text-xs text-slate-350 flex items-start space-x-2 leading-relaxed">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>

                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 4: EDUCATION & SKILLS DETAILS */}
        {activeTab === "about" && (
          <div className="space-y-12 animate-fade-in">
            
            {/* Education Summary Block */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Education block left card */}
              <div className="lg:col-span-1 bg-gradient-to-br from-slate-850 to-blue-950/30 border border-slate-800 rounded-2xl p-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold tracking-tight">Pendidikan</h3>
                  <p className="text-xs text-slate-400 font-mono">EDUCATIONAL PROFILE</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-slate-100 text-base">{personalInfo.university}</h4>
                    <p className="text-xs text-slate-350">{personalInfo.major}</p>
                    <p className="text-xs text-slate-400">Padang, Indonesia | Aug 2023 - Present</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800/80 p-3 rounded-xl">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Indeks Prestasi Kumulatif:</span>
                      <span className="text-sm font-extrabold text-emerald-400">{personalInfo.gpa}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h5 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Mata Kuliah Relevan:</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {["Makroekonomi", "Ekonometrika", "Statistika", "Ekonomi Moneter", "Ekonomi Pembangunan", "Ekonomi Internasional"].map((course, idx) => (
                        <span key={idx} className="px-2.5 py-0.5 rounded text-[10px] bg-slate-800 border border-slate-750 text-slate-350">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/60 space-y-3">
                    <h5 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Sertifikat & Seminar Utama:</h5>
                    <ul className="space-y-2 text-[11px] text-slate-400">
                      <li className="flex items-start space-x-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>Bank Indonesia Research Dissemination (BINS Goes to Campus)</span>
                      </li>
                      <li className="flex items-start space-x-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>LPS Financial Education and Literacy Summit 2025</span>
                      </li>
                    </ul>
                  </div>

                </div>
              </div>

              {/* Skills right card block */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Core Skill Progress bars card */}
                <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800/65 pb-3">
                    <h3 className="font-bold text-lg text-slate-100 flex items-center space-x-2">
                      <Code className="w-5 h-5 text-emerald-400" />
                      <span>Analisis Data & Teknis</span>
                    </h3>
                    <span className="text-xs text-slate-400">Bahasa Pemrograman & Alat</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {skills.technical.map((skill, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-medium text-slate-300">{skill.name}</span>
                          <span className="text-emerald-400 font-mono text-[11px]">{skill.level}%</span>
                        </div>
                        {/* Custom progress background bar */}
                        <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                          <div 
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000" 
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Professional qualities card */}
                <div className="bg-slate-850 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-slate-100 text-sm uppercase tracking-wider">Professional Qualities</h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {skills.professional.map((pSkill, idx) => (
                      <div key={idx} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span className="text-[11px] font-medium text-slate-300 leading-tight">{pSkill}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

            {/* Certifications & Achievements Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Certification List block */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold tracking-tight flex items-center space-x-2">
                  <Award className="w-5 h-5 text-emerald-400" />
                  <span>Sertifikasi Profesional</span>
                </h3>

                <div className="space-y-4">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="bg-slate-850 border border-slate-800 rounded-2xl p-5 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-extrabold text-slate-100 text-sm">{cert.title}</h4>
                        <span className="text-[10px] text-slate-400 font-mono bg-slate-900 px-2 py-0.5 rounded border border-slate-800 shrink-0">{cert.period}</span>
                      </div>
                      <p className="text-xs text-emerald-400 font-semibold">{cert.issuer}</p>
                      <p className="text-xs text-slate-350 leading-relaxed pt-1">{cert.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements block */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold tracking-tight flex items-center space-x-2">
                  <Award className="w-5 h-5 text-blue-400" />
                  <span>Prestasi & Lomba Karya Ilmiah</span>
                </h3>

                <div className="space-y-4">
                  {achievements.map((ach, idx) => (
                    <div key={idx} className="bg-slate-850 border border-slate-800 rounded-2xl p-5 flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex flex-col items-center justify-center shrink-0">
                        <span className="text-xs font-extrabold text-blue-400 uppercase tracking-widest leading-none">Rank</span>
                        <span className="text-lg font-black text-blue-400 leading-none">{ach.rank.split(' ')[1] || '3'}</span>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5">
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/10 border border-amber-500/20 text-amber-400">Nasional</span>
                          <span className="text-[11px] text-slate-400 font-mono">{ach.year}</span>
                        </div>
                        <h4 className="font-extrabold text-slate-100 text-sm">{ach.competition}</h4>
                        <p className="text-xs text-slate-400">{ach.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* FOOTER & GET IN TOUCH */}
      <footer className="bg-slate-950 border-t border-slate-850 mt-16 py-12 relative overflow-hidden">
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pb-8 border-b border-slate-850">
            
            {/* Contact text invitation */}
            <div className="space-y-3">
              <h3 className="text-2xl font-bold tracking-tight text-slate-100">
                Mari Berkolaborasi!
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                Terbuka untuk peluang magang, proyek riset ekonometrika terapan, analisis finansial korporat, manajemen risiko, atau program fintech digital. Silakan hubungi saya secara langsung.
              </p>
            </div>

            {/* Social & contact cards */}
            <div className="flex flex-col gap-3 max-w-sm">
              
              {/* Card 1: Email Copy */}
              <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-slate-300 font-mono truncate max-w-[200px]">
                    {personalInfo.email}
                  </span>
                </div>
                <button 
                  onClick={copyContact}
                  className="px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-all bg-slate-800 text-slate-300 hover:text-white"
                >
                  {copied ? 'Tersalin!' : 'Salin'}
                </button>
              </div>

              {/* Links Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a 
                  href={`tel:${personalInfo.phone}`}
                  className="flex items-center justify-center space-x-1.5 p-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-850 text-slate-300 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  <span>Call/WhatsApp</span>
                </a>
                
                <a 
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1.5 p-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-850 text-slate-300 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>LinkedIn</span>
                </a>
              </div>

            </div>

          </div>

          {/* Footer copyright block */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 Wita Syavirah Andari. Hak Cipta Dilindungi.</p>
            <div className="flex space-x-4">
              <span>Universitas Andalas</span>
              <span>•</span>
              <span>International Program Economics</span>
            </div>
          </div>

        </div>

      </footer>

    </div>
  );
}