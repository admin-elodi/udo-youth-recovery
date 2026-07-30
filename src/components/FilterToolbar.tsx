import React from 'react';

interface FilterToolbarProps {
  selectedVillage: string;
  onVillageChange: (village: string) => void;
  selectedPole: string;
  onPoleChange: (pole: string) => void;
  resultCount: number;
}

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  selectedVillage,
  onVillageChange,
  selectedPole,
  onPoleChange,
  resultCount,
}) => {
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Filters:
        </span>

        <select
          value={selectedVillage}
          onChange={(e) => onVillageChange(e.target.value)}
          className="bg-slate-800 text-xs text-slate-200 border border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer"
        >
          <option value="All">All Villages</option>
          <option value="Umuofo-Ukwu">Umuofor</option>
          <option value="Obinwanne">Umunneorie</option>
          <option value="Umuanya">Uhuala</option>
        </select>

        <select
          value={selectedPole}
          onChange={(e) => onPoleChange(e.target.value)}
          className="bg-slate-800 text-xs text-slate-200 border border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer"
        >
          <option value="All">All Readiness Poles</option>
          <option value="Willing & Receptive">Willing & Receptive Pole</option>
          <option value="Unwilling / Resistant">Unwilling / Resistant Pole</option>
        </select>
      </div>

      <p className="text-xs text-slate-400">
        Showing <span className="font-bold text-white">{resultCount}</span> active profile(s)
      </p>
    </section>
  );
};

export default FilterToolbar;