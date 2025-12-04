import { useState, useEffect } from "react";

interface ExampleShowcaseProps {
  onGetStarted?: () => void;
}

export function ExampleShowcase({ onGetStarted }: ExampleShowcaseProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto relative px-4 sm:px-6">
      {/* Process Flow Header */}
      <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center justify-center gap-4 sm:gap-12 mb-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-base">1</span>
            </div>
            <span className="text-sm sm:text-base font-medium text-gray-700">Upload</span>
          </div>
          <div className="w-8 sm:w-20 h-0.5 bg-gradient-to-r from-primary/30 to-primary/60"></div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-base">2</span>
            </div>
            <span className="text-sm sm:text-base font-medium text-gray-700">Transform</span>
          </div>
          <div className="w-8 sm:w-20 h-0.5 bg-gradient-to-r from-primary/30 to-primary/60"></div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-base">3</span>
            </div>
            <span className="text-sm sm:text-base font-medium text-gray-700">Collage</span>
          </div>
        </div>
      </div>

      {/* Before/After Images */}
      <div className="relative mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className={`order-2 lg:order-1 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group border-4 border-white aspect-[4/5]">
              <div className="absolute top-6 left-6 z-10">
                <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-sm font-bold shadow-sm">
                  Before
                </span>
              </div>
              <img
                src="/example_before.png"
                alt="Original outfit photo - mirror selfie"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          <div className={`order-1 lg:order-2 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group border-4 border-white aspect-[4/5]">
              <div className="absolute top-6 left-6 z-10">
                <span className="bg-primary/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold shadow-sm">
                  After
                </span>
              </div>
              <img
                src="/example_after.png"
                alt="Transformed collage with labeled outfit pieces"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 hidden lg:block transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
          <div className="bg-white rounded-full p-4 shadow-2xl border-4 border-primary/10 animate-pulse hover:animate-none hover:scale-110 transition-transform duration-200">
            <svg
              className="w-8 h-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className={`text-center transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <button
          onClick={onGetStarted}
          className="inline-flex items-center px-8 py-4 text-lg font-bold text-white bg-primary hover:bg-primary-hover rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          See It In Action - Try Free
        </button>
        <p className="text-base text-gray-500 mt-4 font-medium">No signup required • See results instantly</p>
      </div>
    </div>
  );
}
