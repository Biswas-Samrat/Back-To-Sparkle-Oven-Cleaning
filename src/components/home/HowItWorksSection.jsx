// import SectionHeading from "../common/SectionHeading";
// const steps = [
//   ["01", "Get in touch", "Call, message, or request a quote online."],
//   [
//     "02",
//     "We arrive",
//     "We come to you with professional equipment and supplies.",
//   ],
//   [
//     "03",
//     "Deep clean",
//     "Removable parts are removed and cleaned, with a dip tank used where appropriate.",
//   ],
//   [
//     "04",
//     "Enjoy the results",
//     "Your oven is left clean, fresh and ready to use.",
//   ],
// ];
// function HowItWorksSection() {
//   return (
//     <section className="section process">
//       <div className="container">
//         <SectionHeading eyebrow="SIMPLE AS 1, 2, 3" title="How it works" />
//         <div className="steps">
//           {steps.map(([number, title, text]) => (
//             <div className="step" key={number}>
//               <b>{number}</b>
//               <div>
//                 <h3>{title}</h3>
//                 <p>{text}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
// export default HowItWorksSection;
import SectionHeading from "../common/SectionHeading";

const steps = [
  ["01", "Get in touch", "Call, message, or request a quote online."],
  [
    "02",
    "We arrive",
    "We come to you with professional equipment and supplies.",
  ],
  [
    "03",
    "Deep clean",
    "Removable parts are removed and cleaned, with a dip tank used where appropriate.",
  ],
  [
    "04",
    "Enjoy the results",
    "Your oven is left clean, fresh and ready to use.",
  ],
];

function HowItWorksSection() {
  return (
    <section className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="SIMPLE AS 1, 2, 3" title="How it works" />

        <div className="relative mx-auto mt-9 max-w-5xl sm:mt-11">
          <div className="absolute left-5 right-5 top-5 hidden h-px bg-slate-200 lg:block" />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {steps.map(([number, title, text], index) => (
              <div
                key={number}
                className={`group relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6 ${
                  index === 0 || index === 3
                    ? "min-h-[205px] sm:min-h-[220px]"
                    : "min-h-[185px] sm:min-h-[220px]"
                }`}
              >
                <div className="relative z-10 mb-4 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-xs font-bold text-white shadow-md sm:mb-5 sm:h-11 sm:w-11">
                  {number}
                </div>

                <h3 className="text-base font-semibold leading-tight text-slate-900 sm:text-lg">
                  {title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
                  {text}
                </p>

                <div className="mt-4 h-1 w-7 rounded-full bg-blue-100 transition-all duration-300 group-hover:w-12 group-hover:bg-blue-600 sm:mt-5" />

                {index < steps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 z-20 hidden h-px w-3 bg-slate-200 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
