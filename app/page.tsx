import RegistrationForm from './components/RegistrationForm';

export default function Home() {
    return (
        <div className="min-h-screen relative flex items-center justify-center p-4 py-12 md:p-8 selection:bg-red-200">
            {/* Premium Animated Background */}
            <div className="fixed inset-0 z-0 bg-slate-50">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,228,230,0.8),transparent_50%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(254,204,210,0.8),transparent_50%)]"></div>
                <div className="absolute w-full h-full bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
            </div>

            <main className="relative z-10 w-full">
                <RegistrationForm />
            </main>
        </div>
    );
}
