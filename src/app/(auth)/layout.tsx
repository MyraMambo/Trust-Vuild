import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left side - image (hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
          alt="Construction site"
          fill
          className="object-cover"
          sizes="50vw"
          priority
        />
        <div className="absolute inset-0 bg-accent/80" />
        <div className="absolute inset-0 flex flex-col justify-end p-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12v1h2v-1c0-1.1.2-2.15.57-3.13L6 10.3V14h2v-5l1.43-.72C10.58 7.47 11.27 7 12 7s1.42.47 2.57 1.28L16 9v5h2v-3.7l1.43-.72c.37.98.57 2.03.57 3.13v1h2v-1c0-5.52-4.48-10-10-10zM4 15v2h16v-2H4zm1 4v1c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-1H5z"/>
              </svg>
            </div>
            <span className="text-xl font-bold font-heading text-white">
              Trust<span className="text-primary">Build</span>
            </span>
          </div>
          <h2 className="text-2xl font-bold font-heading text-white mb-2">
            Build With Confidence
          </h2>
          <p className="text-white/70 text-sm max-w-md">
            Join Cameroon&apos;s #1 platform for verified construction companies.
            Every contractor is vetted and admin-approved.
          </p>
          <div className="flex gap-4 mt-6">
            {[
              { val: "100+", label: "Companies" },
              { val: "10", label: "Regions" },
              { val: "500+", label: "Clients" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-primary font-bold font-heading text-lg">{s.val}</p>
                <p className="text-white/50 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex flex-col bg-background-secondary">
        <div className="p-4 sm:p-6 lg:hidden">
          <Link href="/" className="flex items-center gap-2 w-fit">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
              <svg className="w-4.5 h-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12v1h2v-1c0-1.1.2-2.15.57-3.13L6 10.3V14h2v-5l1.43-.72C10.58 7.47 11.27 7 12 7s1.42.47 2.57 1.28L16 9v5h2v-3.7l1.43-.72c.37.98.57 2.03.57 3.13v1h2v-1c0-5.52-4.48-10-10-10zM4 15v2h16v-2H4zm1 4v1c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-1H5z"/>
              </svg>
            </div>
            <span className="text-lg font-bold font-heading text-text-primary">
              Trust<span className="text-primary">Build</span>
            </span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 sm:px-8 pb-8 sm:pb-12">
          {children}
        </div>
      </div>
    </div>
  );
}
