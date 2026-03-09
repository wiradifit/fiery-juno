import React from 'react';

interface IdCardTemplateProps {
    id: string;
    fullName: string;
    schoolName: string;
}

export default function IdCardTemplate({ id, fullName, schoolName }: IdCardTemplateProps) {
    // A4 Landscape proportions (297x210) roughly matched in pixels
    return (
        <div className="relative bg-white border-[16px] border-black p-1" style={{ width: '1122px', height: '793px' }}>
            {/* Inner Red border */}
            <div className="w-full h-full border-[6px] border-white relative">
                <div className="w-full h-full border-t-4 border-b-4 border-l-4 border-r-4 border-red-600/0 relative flex flex-col pt-10 px-12">

                    {/* Header section */}
                    <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-8">
                        {/* Logo 1 (Left) */}
                        <div className="w-40 h-40 flex-shrink-0 flex items-center justify-center">
                            {/* Fallback to placeholder if image not found to prevent blank space */}
                            <img
                                src="/logo-left.png"
                                alt="Logo Paskibraka"
                                className="max-w-full max-h-full object-contain"
                                onError={(e) => {
                                    e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>';
                                }}
                            />
                        </div>

                        {/* Text Header */}
                        <div className="text-center font-bold text-black flex-1 mx-8 tracking-wide">
                            <h1 className="text-[34px] leading-tight mb-2">NOMOR PESERTA</h1>
                            <h2 className="text-[34px] leading-tight mb-2">SELEKSI CALON PASKIBRAKA</h2>
                            <h2 className="text-[34px] leading-tight">KOTA BEKASI TAHUN 2026</h2>
                        </div>

                        {/* Logo 2 (Right) */}
                        <div className="w-40 h-40 flex-shrink-0 flex items-center justify-center">
                            <img
                                src="/logo-right.png"
                                alt="Logo Kota Bekasi"
                                className="max-w-full max-h-full object-contain"
                                onError={(e) => {
                                    e.currentTarget.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>';
                                }}
                            />
                        </div>
                    </div>

                    {/* Content sections below header */}
                    <div className="flex mt-2 mb-16 space-x-6 flex-1 h-full">

                        {/* Left box - Photo Instruction */}
                        <div className="w-[280px] h-[450px] border-4 border-black flex flex-col justify-center items-center text-center p-6 text-black flex-shrink-0">
                            <p className="text-2xl font-medium mb-12 uppercase">PAS FOTO 4 X 6</p>

                            <p className="text-2xl mb-8">Warna latar</p>
                            <ul className="text-2xl space-y-4 text-left mr-auto ml-8 list-disc">
                                <li>Putri : merah</li>
                                <li>Putra : biru</li>
                            </ul>
                        </div>

                        {/* Right side - ID and Details */}
                        <div className="flex-1 flex flex-col h-[450px]">
                            {/* ID Box */}
                            <div className="flex-1 border-4 border-black flex items-center justify-center bg-white mb-4">
                                <span className="text-[180px] font-bold text-black tracking-wider block" style={{ transform: 'scaleY(1.1)' }}>{id}</span>
                            </div>

                            {/* Details Boxes */}
                            <div className="h-[75px] border-4 border-black flex items-center px-6 mb-4 bg-white">
                                <p className="text-[26px] font-bold text-black uppercase">NAMA LENGKAP : <span className="font-semibold text-[24px] ml-2">{fullName}</span></p>
                            </div>

                            <div className="h-[75px] border-4 border-black flex items-center px-6 bg-white">
                                <p className="text-[26px] font-bold text-black uppercase">ASAL KESATUAN : <span className="font-semibold text-[24px] ml-2">{schoolName}</span></p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom decorations */}
                    <div className="absolute bottom-6 left-0 right-0 px-2 flex flex-col space-y-3">
                        <div className="h-4 bg-red-600 w-full mx-auto" style={{ width: '99%' }}></div>
                        <div className="h-4 bg-red-600 w-full mx-auto" style={{ width: '99%' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
