"use client";

interface CustomCardProps {
  title?: string;
  price?: string;
  imageSrc?: string;
  imageAlt?: string;
  deliveryText?: string;
  orderLink?: string;
  tags?: string[];
}

const defaultTags = ["Matcha", "Ice Cubes", "Honey", "Milk"];

export default function CustomCard({
  title = "Ice Matcha",
  price = "10$",
  imageSrc = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-mRPlnsIVjVbhHSzTYtDS9hOtta65EItq5A&s",
  imageAlt = "Ice Matcha drink",
  deliveryText = "Free Delivery until 16/06/2026",
  orderLink = "#",
  tags = defaultTags,
}: CustomCardProps) {
  return (
    <div className="w-[280px] xs:w-[300px] sm:w-[320px] bg-[#f5f5f5] rounded-[24px] p-3 shadow-[0_10px_20px_rgba(0,0,0,0.08)] select-none">

      {/* ── Image area ── */}
      <div className="relative rounded-[20px] overflow-hidden bg-[#9caf88]">

        {/* Price badge — concave S-curve clip on the right side */}
        <div
          className="absolute top-0 right-0 bg-[#f5f5f5] font-semibold text-sm text-gray-800 z-10 flex items-start justify-center pt-2 px-3"
          style={{
            width: 70,
            height: 40,
            clipPath: 'path("M0,0 H70 Q70,20 50,20 Q70,20 70,40 V70 H0 Z")',
          }}
        >
          {price}
        </div>

        {/* Product image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full block object-cover"
        />

        {/* Delivery bar */}
        <div className="absolute bottom-0 w-full bg-[#6f8c55] text-white text-center text-[11px] sm:text-xs py-[6px] px-2 truncate">
          {deliveryText}
        </div>
      </div>

      {/* ── Card content ── */}
      <div className="px-[6px] pt-[14px] pb-1">

        {/* Title + Order Now */}
        <div className="flex justify-between items-center gap-2">
          <h2 className="text-base sm:text-[18px] font-semibold text-gray-900 leading-tight">
            {title}
          </h2>
          <a
            href={orderLink}
            className="shrink-0 text-[11px] sm:text-xs text-gray-600 hover:text-gray-900 transition-colors"
          >
            Order Now ↗
          </a>
        </div>

        {/* Ingredient tags */}
        <div className="mt-[10px] flex flex-wrap gap-[6px] pb-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] sm:text-[11px] bg-[#e0e0e0] text-gray-600 px-[8px] py-[4px] rounded-[10px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
