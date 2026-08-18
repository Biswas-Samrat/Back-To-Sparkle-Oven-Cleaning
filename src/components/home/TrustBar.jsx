import { BadgeCheck, CircleCheck, Leaf, ShieldCheck, Star } from "lucide-react";

function TrustBar() {
  const trustItems = [
    {
      icon: CircleCheck,
      value: "100%",
      label: "Recommended",
    },
    {
      icon: Star,
      value: "212+",
      label: "Reviews",
    },
    {
      icon: ShieldCheck,
      value: "Fully",
      label: "Insured",
    },
    {
      icon: BadgeCheck,
      value: "Fully",
      label: "Trained",
    },
    {
      icon: Leaf,
      value: "Eco-Friendly",
      label: "Products",
    },
  ];

  return (
    <section className="w-full border-y border-blue-100 bg-white py-5 sm:py-6">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:justify-between sm:gap-6 lg:gap-10">
          {trustItems.map(({ icon: Icon, value, label }, index) => (
            <div
              key={index}
              className={`flex min-w-0 items-center gap-2.5 rounded-xl border border-blue-100 bg-blue-50/60 px-3 py-3 sm:flex-1 sm:justify-center sm:border-0 sm:bg-transparent sm:px-2 sm:py-2 ${
                index === trustItems.length - 1
                  ? "col-span-2 sm:col-span-1"
                  : ""
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-sm sm:h-10 sm:w-10">
                <Icon size={18} strokeWidth={2.2} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-bold leading-tight text-slate-900 sm:text-sm">
                  {value}
                </p>
                <p className="text-[10px] leading-tight text-slate-500 sm:text-xs">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustBar;
