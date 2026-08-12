const colorMap = {
  red: "bg-white border-red-100 text-red-600",
  blue: "bg-white border-[#0b1f3a]/10 text-[#0b1f3a]",
  green: "bg-white border-emerald-100 text-emerald-600",
  yellow: "bg-white border-amber-100 text-amber-600",
  indigo: "bg-white border-[#0b1f3a]/10 text-[#0b1f3a]",
};

const OverviewCard = ({ number, heading, color = "indigo", icon }) => {
  const cardClass = colorMap[color] || colorMap.indigo;

  return (
    <div className={`rounded-2xl border p-5 shadow-sm bg-white ${cardClass}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{heading}</p>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{number}</p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4ff] text-[#0b1f3a] shadow-sm">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default OverviewCard;