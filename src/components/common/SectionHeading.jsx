// function SectionHeading({ eyebrow, title, children, light = false }) {
//   return (
//     <div className={`section-heading ${light ? "light" : ""}`}>
//       <span className="eyebrow">{eyebrow}</span>
//       <h2>{title}</h2>
//       {children && <p>{children}</p>}
//     </div>
//   );
// }

// export default SectionHeading;
function SectionHeading({ eyebrow, title, children, light = false }) {
  return (
    <div
      className={`mx-auto max-w-2xl text-center ${
        light ? "text-white" : "text-slate-900"
      }`}
    >
      <span
        className={`text-xs font-bold tracking-[0.2em] ${
          light ? "text-blue-200" : "text-blue-600"
        }`}
      >
        {eyebrow}
      </span>

      <h2 className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>

      {children && (
        <p
          className={`mx-auto mt-3 max-w-xl text-sm leading-6 sm:text-base ${
            light ? "text-blue-100" : "text-slate-500"
          }`}
        >
          {children}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
