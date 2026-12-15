import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-brand-white py-24 lg:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center space-y-6">
        <p className="text-sm font-medium text-brand-blue">404 — Page Not Found</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy">
          The page you are looking for does not exist.
        </h1>
        <p className="text-base text-brand-slate">
          It may have been moved or the URL may contain a typo. You can return
          to the homepage or explore our services below.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            href="/"
            className="dw-btn-primary px-5 py-2.5 text-sm"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="dw-btn-secondary px-5 py-2.5 text-sm"
          >
            View Services
          </Link>
        </div>
      </div>
    </div>
  );
}
