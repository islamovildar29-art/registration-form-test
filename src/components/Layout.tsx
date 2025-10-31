import Header from './Header';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#E7EAFA] relative">
      <Header />
      <main className="max-w-4xl mx-auto min-h-screen flex items-center justify-center">
        {children}
      </main>
    </div>
  );
}