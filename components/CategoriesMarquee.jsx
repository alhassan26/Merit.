import { categories } from "@/assets/assets";

const CategoriesMarquee = () => {
    return (
        <div className="overflow-hidden w-full relative max-w-7xl mx-auto select-none group my-16 md:my-20" aria-label="Product categories">
            <div className="absolute left-0 top-0 h-full w-24 md:w-32 z-10 pointer-events-none bg-gradient-to-r from-neutral-50 to-transparent" />
            <div className="flex min-w-[200%] animate-[marqueeScroll_30s_linear_infinite] sm:animate-[marqueeScroll_40s_linear_infinite] group-hover:[animation-play-state:paused] gap-3 md:gap-4" >
                {[...categories, ...categories, ...categories].map((category, index) => (
                    <button
                        key={index}
                        className="flex-shrink-0 px-5 md:px-6 py-2.5 md:py-3 bg-white border border-neutral-200 rounded-xl text-neutral-600 text-sm md:text-base font-medium hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 hover:shadow-sm active:scale-[0.98] transition-all duration-fast whitespace-nowrap"
                        type="button"
                    >
                        {category}
                    </button>
                ))}
            </div>
            <div className="absolute right-0 top-0 h-full w-24 md:w-32 z-10 pointer-events-none bg-gradient-to-l from-neutral-50 to-transparent" />
        </div>
    );
};

export default CategoriesMarquee;