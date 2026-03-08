import { notFound } from "next/navigation";
import Link from "next/link";
import { packages } from "@/data/packages";
import {
  Clock,
  Users,
  Star,
  CheckCircle2,
  MapPin,
  ArrowLeft,
  Calendar,
  ChevronRight,
  DollarSign,
} from "lucide-react";
import CTA from "@/components/CTA";
import ImageGallery from "@/components/ImageGallery";

interface PackageDetailPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return packages.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PackageDetailPageProps) {
  const pkg = packages.find((p) => p.id === params.id);
  if (!pkg) return { title: "Package Not Found" };
  return {
    title: `${pkg.title} | TravelExplorer`,
    description: pkg.description,
  };
}

export default function PackageDetailPage({ params }: PackageDetailPageProps) {
  const pkg = packages.find((p) => p.id === params.id);
  if (!pkg) notFound();

  return (
    <>
      {/* Back link */}
      <div className="pt-20 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/packages"
          className="inline-flex items-center gap-1.5 text-gray-500 hover:text-blue-600 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Packages
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── LEFT / MAIN CONTENT ── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Image Gallery (client component) */}
            <ImageGallery
              image={pkg.image}
              title={pkg.title}
              category={pkg.category}
            />

            {/* Package name + meta */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                {pkg.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  {pkg.destination}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-500" />
                  {pkg.duration} Days
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-blue-500" />
                  Max {pkg.groupSize} people
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-gray-700">{pkg.rating}</span>
                  <span>({pkg.reviewCount} reviews)</span>
                </span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">About This Trip</h2>
              <p className="text-gray-600 leading-relaxed">{pkg.description}</p>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Trip Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 border border-blue-100"
                  >
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Itinerary */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Day-by-Day Itinerary</h2>
              <div className="relative pl-8 border-l-2 border-gray-200 space-y-5">
                {pkg.itinerary.map((day) => (
                  <div key={day.day} className="relative">
                    <div className="absolute -left-[41px] w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold border-4 border-white shadow">
                      {day.day}
                    </div>
                    <div className="ml-2 p-5 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span className="text-xs text-blue-600 font-semibold uppercase tracking-wide">
                          Day {day.day}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-gray-900 mb-1">{day.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">What&apos;s Included</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.includes.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT / BOOKING SIDEBAR ── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-gray-200 shadow-xl bg-white overflow-hidden">

              {/* Price block */}
              <div className="p-6 bg-gradient-to-br from-blue-600 to-teal-500">
                <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">
                  Starting from
                </p>
                <div className="flex items-end gap-1">
                  <DollarSign className="w-6 h-6 text-white mb-1" />
                  <span className="text-4xl font-extrabold text-white">
                    {pkg.price.toLocaleString()}
                  </span>
                </div>
                <p className="text-white/60 text-sm mt-1">per person, all inclusive</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 divide-x divide-gray-100 border-b border-gray-100">
                <div className="p-4 text-center">
                  <Clock className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                  <div className="text-base font-bold text-gray-900">{pkg.duration} Days</div>
                  <div className="text-xs text-gray-400">Duration</div>
                </div>
                <div className="p-4 text-center">
                  <Users className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                  <div className="text-base font-bold text-gray-900">Max {pkg.groupSize}</div>
                  <div className="text-xs text-gray-400">Group Size</div>
                </div>
              </div>

              {/* Booking actions */}
              <div className="p-6 space-y-3">
                <button className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
                  Book This Package
                  <ChevronRight className="w-4 h-4" />
                </button>
                <Link
                  href="/contact"
                  className="flex items-center justify-center w-full py-3 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Ask a Question
                </Link>
                <p className="text-xs text-center text-gray-400 pt-1">
                  ✓ Free cancellation up to 30 days before departure
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <CTA />
    </>
  );
}
