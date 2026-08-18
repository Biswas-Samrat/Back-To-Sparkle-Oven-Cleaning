// import { ArrowRight } from "lucide-react";
// import SectionHeading from "../common/SectionHeading";
// import { services } from "../../data/services";
// function ServicesSection() {
//   return (
//     <section className="section services" id="services">
//       <div className="container">
//         <SectionHeading
//           eyebrow="WHAT WE CLEAN"
//           title="Professional oven cleaning services"
//         >
//           From everyday oven cleans to specialist cleaning jobs, we'll take care
//           of the grime so you don't have to.
//         </SectionHeading>
//         <div className="service-grid">
//           {services.map((service, index) => (
//             <article className="service-card" key={service.name}>
//               <span className="service-number">
//                 {String(index + 1).padStart(2, "0")}
//               </span>
//               <div className="service-icon">{service.icon}</div>
//               <h3>{service.name}</h3>
//               <p>{service.description}</p>
//               <a href="#booking">
//                 Ask about this service <ArrowRight size={15} />
//               </a>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// export default ServicesSection;
import { ArrowRight } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { services } from "../../data/services";

function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="WHAT WE CLEAN"
          title="Professional oven cleaning services"
        >
          From everyday oven cleans to specialist cleaning jobs, we'll take care
          of the grime so you don't have to.
        </SectionHeading>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {services.map((service, index) => (
            <article
              key={service.name}
              className={`group relative flex min-h-[190px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:min-h-[205px] sm:p-5 lg:min-h-[215px] ${
                index === 0 || index === 5 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="absolute right-4 top-4 text-xs font-semibold tracking-wider text-slate-300 sm:right-5 sm:top-5">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg font-semibold text-blue-600 transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white sm:h-11 sm:w-11">
                {service.icon}
              </div>

              <h3 className="max-w-[85%] text-base font-semibold leading-tight text-slate-900 sm:text-lg">
                {service.name}
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-5">
                {service.description}
              </p>

              <a
                href="#booking"
                className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-blue-600 transition-all duration-300 group-hover:gap-2.5 sm:text-sm"
              >
                Ask about this service
                <ArrowRight size={14} />
              </a>

              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
