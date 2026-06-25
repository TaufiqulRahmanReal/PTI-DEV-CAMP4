import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Dialog,
    DialogPanel,
    DialogTitle,
    DialogBackdrop
} from '@headlessui/react';
import {
    ChevronDownIcon,
    XMarkIcon,
    SunIcon,
    MoonIcon,
    InformationCircleIcon,
    ExclamationTriangleIcon,
    ArrowLeftIcon,
    CheckCircleIcon,
    SparklesIcon
} from '@heroicons/react/24/outline';

// FAQ Static Data
const faqData = [
    {
        id: 'faq-1',
        question: "Apa itu DevCamp dan untuk siapa program ini dirancang?",
        answer: "DevCamp adalah program pelatihan intensif pengembangan web yang dirancang untuk developer junior hingga menengah guna menguasai teknologi modern seperti Laravel, Inertia.js, React, dan Tailwind CSS."
    },
    {
        id: 'faq-2',
        question: "Mengapa penting menggunakan Headless UI dibandingkan komponen manual?",
        answer: "Headless UI menyediakan komponen tanpa gaya (unstyled) yang sepenuhnya ramah aksesibilitas (WAI-ARIA compliant). Komponen ini secara otomatis menangani navigasi keyboard, status fokus, dan atribut pembaca layar (seperti aria-expanded) secara bawaan."
    },
    {
        id: 'faq-3',
        question: "Bagaimana Inertia.js menghubungkan Laravel dan React?",
        answer: "Inertia.js memungkinkan kita membuat Single Page Application (SPA) berbasis React tanpa perlu membuat API REST atau GraphQL yang terpisah. Controller Laravel dapat langsung mengembalikan data (props) ke komponen React."
    }
];

export default function Task2() {
    // LOGIKA 1: Tema (Dark/Light) dengan Sinkronisasi Komponen
    const [isDarkMode, setIsDarkMode] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') === 'dark' ||
                   (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
        }
        return false;
    });

    useEffect(() => {
        const root = document.documentElement;
        if (isDarkMode) {
            root.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            root.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);
    // LOGIKA 2: State Modal Pop-Up
    const [activeModalType, setActiveModalType] = useState(null); // 'register' | 'info' | 'delete' | null
    const [registrationSuccess, setRegistrationSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', track: 'Fullstack Laravel + React' });

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        setRegistrationSuccess(true);
        setTimeout(() => {
            setRegistrationSuccess(false);
            setActiveModalType(null);
            setFormData({ name: '', email: '', track: 'Fullstack Laravel + React' });
        }, 1800);
    };

    return (
        /*
           Wrapper Class "dark" ini menjamin dark mode & light mode
           berfungsi secara instan dan 100% konsisten di semua lingkungan browser.
        */
        <div className={isDarkMode ? 'dark' : ''}>
            <div className="min-h-screen bg-neutral-50 text-neutral-900 transition-colors duration-250 dark:bg-neutral-950 dark:text-neutral-50 font-sans pb-32">
                <Head title="Tugas 2 - FAQ Accordion & Modal Pop-Up" />

                {/* SLIM MINIMALIST NAVIGATION BAR */}
                <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-neutral-50/90 backdrop-blur-xs dark:border-neutral-800 dark:bg-neutral-950/90 transition-colors">
                    <div className="mx-auto flex max-w-6xl h-14 items-center justify-between px-4 sm:px-6">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/"
                                className="inline-flex items-center text-xs font-mono tracking-tight text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors"
                            >
                                <ArrowLeftIcon className="mr-1.5 h-3 w-3" />
                                BACK TO HUB
                            </Link>
                            <span className="text-neutral-300 dark:text-neutral-700">/</span>
                            <span className="text-xs font-mono tracking-wider font-semibold text-neutral-800 dark:text-neutral-200">
                                SQUAD_02.MODULE
                            </span>
                        </div>

                        {/* Minimalist Theme Toggle Switcher */}
                        <button
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-850 text-neutral-700 dark:text-neutral-300 text-[10px] font-mono tracking-wider transition-all"
                            title="Toggle visual style"
                        >
                            {isDarkMode ? (
                                <>
                                    <SunIcon className="h-3.5 w-3.5 text-amber-500" />
                                    <span>LIGHT_MODE</span>
                                </>
                            ) : (
                                <>
                                    <MoonIcon className="h-3.5 w-3.5 text-indigo-600" />
                                    <span>DARK_MODE</span>
                                </>
                            )}
                        </button>
                    </div>
                </header>

                <main className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">

                    {/* SECTION 1: DEV PORTAL TITLE & STATS */}
                    <div className="border-b border-neutral-200 dark:border-neutral-800 pb-8 mb-12">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div>
                                <span className="text-[10px] font-mono tracking-widest text-indigo-600 dark:text-indigo-400 font-bold uppercase">
                                    Interactive Sandbox Page
                                </span>
                                <h1 className="text-3xl font-extrabold tracking-tight mt-1 text-neutral-900 dark:text-white font-mono">
                                    FAQ & MODAL PLAYGROUND
                                </h1>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-mono">
                                <div className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded">
                                    <span className="text-neutral-400 dark:text-neutral-500 mr-2">TECH:</span>
                                    <span className="font-semibold text-neutral-800 dark:text-neutral-200">React 19 + Tailwind v4</span>
                                </div>
                                <div className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded">
                                    <span className="text-neutral-400 dark:text-neutral-500 mr-2">STATUS:</span>
                                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">READY</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* TWO-COLUMN LAYOUT: ELEGANT, HAND-CRAFTED DEVELOPER PORTAL */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* COLUMN A: FAQ ACCORDION (LG: 7 COLS) */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                                    <h2 className="text-sm font-mono tracking-widest font-bold uppercase text-neutral-450 dark:text-neutral-300">
                                        01. FAQ ACCORDION
                                    </h2>
                                </div>
                                <span className="text-[10px] font-mono text-neutral-400">WAI-ARIA COMPLIANT</span>
                            </div>

                            <div className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg divide-y divide-neutral-200 dark:divide-neutral-800 overflow-hidden">
                                {faqData.map((faq, idx) => (
                                    <Disclosure key={faq.id}>
                                        {({ open }) => (
                                            <div className="transition-all duration-200">
                                                <DisclosureButton
                                                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-neutral-800 hover:bg-neutral-50/80 focus:outline-hidden dark:text-neutral-200 dark:hover:bg-neutral-850/50 cursor-pointer"
                                                >
                                                    <span className="flex items-center gap-4">
                                                        <span className="font-mono text-xs text-neutral-400 dark:text-neutral-600">0{idx + 1}</span>
                                                        <span>{faq.question}</span>
                                                    </span>
                                                    <ChevronDownIcon
                                                        className={`h-4 w-4 text-neutral-400 transition-transform duration-300 shrink-0 ml-2 ${
                                                            open ? "transform rotate-180 text-indigo-600 dark:text-indigo-400" : ""
                                                        }`}
                                                    />
                                                </DisclosureButton>

                                                <DisclosurePanel
                                                    transition
                                                    className="origin-top transition duration-200 ease-out data-[closed]:-translate-y-1.5 data-[closed]:opacity-0"
                                                >
                                                    <div className="px-5 pb-5 pt-1 pl-12 text-xs text-neutral-600 dark:text-neutral-450 leading-relaxed border-t border-neutral-100 dark:border-neutral-800/40 bg-neutral-50/30 dark:bg-neutral-950/20">
                                                        {faq.answer}
                                                    </div>
                                                </DisclosurePanel>
                                            </div>
                                        )}
                                    </Disclosure>
                                ))}
                            </div>
                        </div>

                        {/* COLUMN B: MODAL CONTROLLERS (LG: 5 COLS) */}
                        <div className="lg:col-span-5 space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                                    <h2 className="text-sm font-mono tracking-widest font-bold uppercase text-neutral-450 dark:text-neutral-300">
                                        02. MODAL TRIGGER
                                    </h2>
                                </div>
                                <span className="text-[10px] font-mono text-neutral-400">FOCUS TRAP ENABLED</span>
                            </div>

                            <div className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg p-5 space-y-4">
                                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed font-mono">
                                    Klik salah satu pemicu di bawah untuk membuka modal interaktif dengan focus-trapping dan scroll-lock:
                                </p>

                                <div className="space-y-2.5 pt-2">
                                    {/* Action Trigger 1 */}
                                    <button
                                        onClick={() => setActiveModalType('register')}
                                        className="w-full flex items-center justify-between rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 hover:bg-neutral-100 dark:hover:bg-neutral-900 px-4 py-3.5 text-xs font-mono text-neutral-700 dark:text-neutral-300 transition-all cursor-pointer font-semibold"
                                    >
                                        <span>[01] FORM REGISTRASI</span>
                                        <span className="text-[9px] text-neutral-400 tracking-wider">OPEN_DIALOG &rarr;</span>
                                    </button>

                                    {/* Action Trigger 2 */}
                                    <button
                                        onClick={() => setActiveModalType('info')}
                                        className="w-full flex items-center justify-between rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 hover:bg-neutral-100 dark:hover:bg-neutral-900 px-4 py-3.5 text-xs font-mono text-neutral-700 dark:text-neutral-300 transition-all cursor-pointer font-semibold"
                                    >
                                        <span>[02] DETAIL JADWAL</span>
                                        <span className="text-[9px] text-neutral-400 tracking-wider">OPEN_DIALOG &rarr;</span>
                                    </button>

                                    {/* Action Trigger 3 */}
                                    <button
                                        onClick={() => setActiveModalType('delete')}
                                        className="w-full flex items-center justify-between rounded border border-rose-200/50 dark:border-rose-900/30 bg-rose-50/5 dark:bg-rose-950/5 hover:bg-rose-50/20 dark:hover:bg-rose-950/15 px-4 py-3.5 text-xs font-mono text-rose-700 dark:text-rose-450 transition-all cursor-pointer font-semibold"
                                    >
                                        <span>[03] KONFIRMASI HAPUS</span>
                                        <span className="text-[9px] text-rose-400 tracking-wider">DANGER_ALERT &rarr;</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                </main>

                {/* ========================================================================= */}
                {/* DIALOG 1: MODAL REGISTRASI                                                */}
                {/* ========================================================================= */}
                <Dialog
                    open={activeModalType === 'register'}
                    onClose={() => setActiveModalType(null)}
                    className="relative z-50"
                >
                    <DialogBackdrop
                        transition
                        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs transition-opacity duration-300 ease-out data-[closed]:opacity-0"
                    />

                    <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                        <DialogPanel
                            transition
                            className="w-full max-w-md transform overflow-hidden rounded-md bg-white p-6 shadow-xl transition-all duration-200 ease-out data-[closed]:scale-98 data-[closed]:opacity-0 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
                        >
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 dark:border-neutral-800/60">
                                <DialogTitle className="text-sm font-mono font-bold text-neutral-900 dark:text-zinc-100 uppercase tracking-tight">
                                    Form Registrasi DevCamp
                                </DialogTitle>
                                <button
                                    onClick={() => setActiveModalType(null)}
                                    className="rounded p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-hidden cursor-pointer"
                                >
                                    <XMarkIcon className="h-4 w-4" />
                                </button>
                            </div>

                            {registrationSuccess ? (
                                <div className="mt-8 flex flex-col items-center justify-center py-6 text-center">
                                    <CheckCircleIcon className="h-10 w-10 text-emerald-500 animate-bounce" />
                                    <h4 className="mt-3 text-xs font-mono font-bold text-neutral-900 dark:text-white uppercase">Data Terkirim</h4>
                                    <p className="mt-1 text-[11px] text-neutral-400 font-mono">Pendaftaran terkonfirmasi.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-4 font-mono text-xs">
                                    <div>
                                        <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">
                                            Nama Lengkap
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({...formData, name: e.target.value})}
                                            placeholder="Budi Santoso"
                                            className="w-full rounded border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-800 focus:border-indigo-500 focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:focus:border-indigo-400"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">
                                            Alamat Email
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={e => setFormData({...formData, email: e.target.value})}
                                            placeholder="budi@example.com"
                                            className="w-full rounded border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-800 focus:border-indigo-500 focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:focus:border-indigo-400"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-neutral-500 uppercase mb-1">
                                            Pilihan Track Skuad
                                        </label>
                                        <select
                                            value={formData.track}
                                            onChange={e => setFormData({...formData, track: e.target.value})}
                                            className="w-full rounded border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs text-neutral-800 focus:border-indigo-500 focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:focus:border-indigo-400"
                                        >
                                            <option>Fullstack Laravel + React</option>
                                            <option>Slicing & Tailwind Expert</option>
                                            <option>Hooks & Interactivity</option>
                                        </select>
                                    </div>

                                    <div className="mt-6 flex justify-end gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-800/60">
                                        <button
                                            type="button"
                                            onClick={() => setActiveModalType(null)}
                                            className="rounded border border-neutral-200 bg-white px-3 py-2 text-[10px] font-bold text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 focus:outline-hidden cursor-pointer"
                                        >
                                            BATAL
                                        </button>
                                        <button
                                            type="submit"
                                            className="rounded bg-indigo-650 px-3 py-2 text-[10px] font-bold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 focus:outline-hidden cursor-pointer"
                                        >
                                            DAFTAR
                                        </button>
                                    </div>
                                </form>
                            )}
                        </DialogPanel>
                    </div>
                </Dialog>

                {/* ========================================================================= */}
                {/* DIALOG 2: DETAIL JADWAL ACARA                                             */}
                {/* ========================================================================= */}
                <Dialog
                    open={activeModalType === 'info'}
                    onClose={() => setActiveModalType(null)}
                    className="relative z-50"
                >
                    <DialogBackdrop
                        transition
                        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs transition-opacity duration-300 ease-out data-[closed]:opacity-0"
                    />

                    <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                        <DialogPanel
                            transition
                            className="w-full max-w-md transform overflow-hidden rounded-md bg-white p-6 shadow-xl transition-all duration-200 ease-out data-[closed]:scale-98 data-[closed]:opacity-0 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
                        >
                            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 dark:border-neutral-800/60">
                                <DialogTitle className="text-sm font-mono font-bold text-neutral-900 dark:text-zinc-100 uppercase tracking-tight flex items-center gap-2">
                                    <InformationCircleIcon className="h-4.5 w-4.5 text-emerald-500" />
                                    Jadwal Sesi Bootcamp
                                </DialogTitle>
                                <button
                                    onClick={() => setActiveModalType(null)}
                                    className="rounded p-1 text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-hidden cursor-pointer"
                                >
                                    <XMarkIcon className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="mt-4 space-y-4 text-xs font-mono text-neutral-600 dark:text-neutral-400">
                                <div className="rounded border border-emerald-200 bg-emerald-50/5 p-3 text-emerald-800 dark:border-emerald-950/50 dark:bg-emerald-950/10 dark:text-emerald-300 leading-relaxed text-[11px]">
                                    <strong>Topik Utama Sesi 2:</strong> Mengintegrasikan React Hooks & Headless UI untuk antarmuka yang dinamis dan ramah pembaca layar (accessibility).
                                </div>

                                <div className="border border-neutral-200 dark:border-neutral-800 rounded overflow-hidden text-[10px]">
                                    <div className="flex border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50 font-bold px-3 py-2">
                                        <div className="w-20">WAKTU</div>
                                        <div>AGENDA KEGIATAN</div>
                                    </div>
                                    <div className="flex border-b border-neutral-200 dark:border-neutral-800 px-3 py-2">
                                        <div className="w-20 shrink-0 text-indigo-500 font-bold">09:00 - 10:30</div>
                                        <div>Pengenalan React Hooks (useState & useEffect)</div>
                                    </div>
                                    <div className="flex border-b border-neutral-200 dark:border-neutral-800 px-3 py-2">
                                        <div className="w-20 shrink-0 text-indigo-500 font-bold">10:45 - 12:00</div>
                                        <div>Praktik Integrasi Headless UI di Laravel</div>
                                    </div>
                                    <div className="flex px-3 py-2">
                                        <div className="w-20 shrink-0 text-indigo-500 font-bold">13:00 - 15:00</div>
                                        <div>Audit Aksesibilitas Web & Keyboard Control</div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end pt-4 border-t border-neutral-100 dark:border-neutral-800/60">
                                <button
                                    onClick={() => setActiveModalType(null)}
                                    className="rounded bg-neutral-900 px-4 py-2 text-[10px] font-bold text-white hover:bg-neutral-800 dark:bg-neutral-800 dark:hover:bg-neutral-700 focus:outline-hidden cursor-pointer"
                                >
                                    TUTUP
                                </button>
                            </div>
                        </DialogPanel>
                    </div>
                </Dialog>

                {/* ========================================================================= */}
                {/* DIALOG 3: KONFIRMASI HAPUS                                                */}
                {/* ========================================================================= */}
                <Dialog
                    open={activeModalType === 'delete'}
                    onClose={() => setActiveModalType(null)}
                    className="relative z-50"
                >
                    <DialogBackdrop
                        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs transition-opacity duration-300 ease-out data-[closed]:opacity-0"
                    />

                    <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
                        <DialogPanel
                            className="w-full max-w-sm transform overflow-hidden rounded-md bg-white p-6 shadow-xl transition-all duration-200 ease-out data-[closed]:scale-98 data-[closed]:opacity-0 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200/50 dark:border-rose-900/30">
                                    <ExclamationTriangleIcon className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                                </div>
                                <div className="font-mono">
                                    <DialogTitle className="text-sm font-bold text-neutral-950 dark:text-white uppercase tracking-tight">
                                        Konfirmasi Penghapusan
                                    </DialogTitle>
                                    <div className="mt-2">
                                        <p className="text-[11px] text-neutral-500 dark:text-neutral-450 leading-relaxed">
                                            Apakah Anda yakin ingin membatalkan pendaftaran? Tindakan ini bersifat permanen.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-800/60">
                                <button
                                    onClick={() => setActiveModalType(null)}
                                    className="rounded border border-neutral-200 bg-white px-3 py-2 text-[10px] font-bold text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 focus:outline-hidden cursor-pointer"
                                >
                                    BATAL
                                </button>
                                <button
                                    onClick={() => setActiveModalType(null)}
                                    className="rounded bg-rose-600 px-3 py-2 text-[10px] font-bold text-white hover:bg-rose-700 focus:outline-hidden cursor-pointer"
                                >
                                    HAPUS
                                </button>
                            </div>
                        </DialogPanel>
                    </div>
                </Dialog>

            </div>
        </div>
    );
}
