import Header from "@/components/layout/header";

export default function Home() {
    return (
        <>
            <Header />

            <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-6">
                <div className="flex flex-col items-center gap-6 text-center">
                    <span className="text-sm font-medium tracking-widest text-primary">
                        SHAHAN CHARM
                    </span>

                    <h1 className="text-4xl font-bold text-text-primary sm:text-6xl">
                        شاهان چرم
                    </h1>

                    <p className="max-w-md text-base leading-8 text-text-secondary sm:text-lg">
                        زیبایی در سادگی، ماندگاری در کیفیت.
                    </p>

                    <div className="mt-4 h-1 w-16 rounded-full bg-primary" />
                </div>
            </main>
        </>
    );
}