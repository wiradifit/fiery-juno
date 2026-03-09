'use client';

import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Loader2, Download, User, School, CheckCircle2, FileSignature } from 'lucide-react';
import IdCardTemplate from './IdCardTemplate';

export default function RegistrationForm() {
    const [formData, setFormData] = useState({
        fullName: '',
        gender: 'Laki - Laki',
        schoolName: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [generatedData, setGeneratedData] = useState<{ id: string, fullName: string, schoolName: string } | null>(null);

    const cardRef = useRef<HTMLDivElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to register');
            }

            setGeneratedData(data);
            setSuccess(true);

            // Force a tiny delay so React can render the hidden ID card with the new data before we capture it
            setTimeout(() => {
                generatePDF(data.id);
            }, 500);

        } catch (error) {
            console.error(error);
            alert('Error registering. Please try again.');
            setLoading(false);
        }
    };

    const generatePDF = async (id: string) => {
        if (!cardRef.current) return;

        try {
            // Temporarily make it visible for html2canvas to capture effectively
            // html2canvas struggles with display: none, so we position it off-screen
            const canvas = await html2canvas(cardRef.current, {
                scale: 3, // High quality
                useCORS: true,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/png');

            // A4 Landscape is 297x210mm.
            // We'll create a landscape PDF of a custom size or standard A4, but A4 works best.
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'mm',
                format: 'a4'
            });

            // Calculate dimensions to fit neatly in A4
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            // Add image to PDF at center
            const xOffset = 0;
            const yOffset = (pdf.internal.pageSize.getHeight() - pdfHeight) / 2;

            pdf.addImage(imgData, 'PNG', xOffset, yOffset, pdfWidth, pdfHeight);
            pdf.save(`Kartu_Peserta_Paskibraka_${id}.pdf`);

        } catch (error) {
            console.error('Failed to generate PDF', error);
            alert('Registration successful but failed to generate PDF. You can try downloading again.');
        } finally {
            setLoading(false);
            // Reset form on success
            setFormData({
                fullName: '',
                gender: 'Laki - Laki',
                schoolName: ''
            });
            setTimeout(() => setSuccess(false), 3000);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto backdrop-blur-xl bg-white/70 border border-white/40 shadow-2xl rounded-3xl overflow-hidden p-8 sm:p-10 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 pointer-events-none"></div>

            <div className="relative z-10">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-3 bg-red-600/10 rounded-2xl mb-4 text-red-600">
                        <FileSignature size={32} />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-700 to-red-500 mb-3 tracking-tight">
                        Registrasi Paskibraka
                    </h1>
                    <p className="text-gray-600 text-sm font-medium">Nomor Peserta Seleksi Calon Paskibraka<br />Tingkat Kota Bekasi Tahun 2026</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Nama Lengkap</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                required
                                className="w-full pl-11 pr-4 py-3.5 bg-white/80 border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 rounded-xl outline-none transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-sm"
                                placeholder="Masukkan nama lengkap Anda"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Jenis Kelamin</label>
                        <div className="grid grid-cols-2 gap-4">
                            {['Laki - Laki', 'Perempuan'].map((gender) => (
                                <label
                                    key={gender}
                                    className={`cursor-pointer flex items-center justify-center py-3.5 border rounded-xl transition-all duration-200 shadow-sm font-medium
                    ${formData.gender === gender
                                            ? 'bg-red-50 border-red-400 text-red-700 ring-2 ring-red-100'
                                            : 'bg-white/80 border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                                >
                                    <input
                                        type="radio"
                                        name="gender"
                                        value={gender}
                                        checked={formData.gender === gender}
                                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                        className="sr-only"
                                    />
                                    {gender}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Asal Kesatuan</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <School className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                required
                                className="w-full pl-11 pr-4 py-3.5 bg-white/80 border border-gray-200 focus:border-red-400 focus:ring-4 focus:ring-red-100 rounded-xl outline-none transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-sm"
                                placeholder="Contoh: SMAN 1 Bekasi"
                                value={formData.schoolName}
                                onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading || success}
                            className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-xl shadow-lg text-white font-semibold bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 focus:outline-none focus:ring-4 focus:ring-red-200 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 transform active:scale-95"
                        >
                            {success ? (
                                <>
                                    <CheckCircle2 className="mr-2 h-5 w-5" />
                                    Berhasil Disimpan
                                </>
                            ) : loading ? (
                                <>
                                    <Loader2 className="animate-spin mr-2 h-5 w-5" />
                                    Memproses Pendaftaran...
                                </>
                            ) : (
                                <>
                                    <Download className="mr-2 h-5 w-5" />
                                    Daftar & Unduh PDF
                                </>
                            )}
                        </button>
                        <p className="text-center text-xs text-gray-500 mt-4 leading-relaxed">
                            Dengan mendaftar, Anda menyetujui seluruh syarat dan ketentuan seleksi Paskibraka Kota Bekasi.
                        </p>
                    </div>
                </form>
            </div>

            {/* Hidden PDF Template Container */}
            <div className="fixed" style={{ left: '-9999px', top: '-9999px' }}>
                <div ref={cardRef}>
                    {generatedData && (
                        <IdCardTemplate
                            id={generatedData.id}
                            fullName={generatedData.fullName}
                            schoolName={generatedData.schoolName}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
