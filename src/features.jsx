// Features.jsx
import React from "react";
import {
  RefreshCw,
  Wrench,
  Award,
  Search,
  Monitor,
  CloudUpload,
  ClipboardCheck,
  Server,
} from "lucide-react";

const features = [
  {
    Icon: RefreshCw,
    title: "Agile software development",
    text:
      "Our project managers implement an agile methodology to allow scalability and reliable deliverability.",
  },
  {
    Icon: Wrench,
    title: "Platform maintenance & support",
    text:
      "Dedicated teams ensure fast turnaround for content updates, security and troubleshooting.",
  },
  {
    Icon: Award,
    title: "Trusted experience",
    text:
      "We’ve been building custom software solutions for years — the knowledge and experience to take your idea forward.",
  },
  {
    Icon: Search,
    title: "Transparency",
    text:
      "Honesty and regular progress checks keep projects on schedule and clients informed.",
  },
  {
    Icon: Monitor,
    title: "UX & UI",
    text:
      "We design for usability and functionality — interfaces that delight and convert.",
  },
  {
    Icon: CloudUpload,
    title: "Deployment solutions",
    text:
      "We handle app and platform deployments (App Store, Play Store, hosting) so you don’t have to worry.",
  },
  {
    Icon: ClipboardCheck,
    title: "QA",
    text:
      "All solutions are thoroughly tested during development and are continuously improved.",
  },
  {
    Icon: Server,
    title: "Dedicated DevOps teams",
    text:
      "Assigned DevOps teams provide efficient end-to-end delivery and reliable operations.",
  },
];

export default function Features() {
  return (
    <section className="w-full bg-white/95 py-16 md:py-24 px-6 md:px-12 lg:px-24">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10 md:mb-14">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
          Why choose <span className="text-green-600">Xogrammer?</span>
        </h2>
        <p className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
          We combine engineering discipline, user-first design and operational
          excellence to deliver scalable, secure and maintainable software for
          businesses of all sizes.
        </p>
      </div>

      {/* Features grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-4 md:space-x-6 lg:space-x-8"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-14 md:h-14 rounded-lg bg-green-50 flex items-center justify-center shadow-sm">
                  <f.Icon className="w-6 h-6 text-green-600" />
                </div>
              </div>

              <div>
                <h3 className="text-base sm:text-lg md:text-lg font-semibold text-gray-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm sm:text-sm md:text-base text-gray-600 max-w-xl">
                  {f.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* NOTE: No Learn More / CTA button here per your request */}
      </div>
    </section>
  );
}
