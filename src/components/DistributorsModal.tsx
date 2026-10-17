import React, { useState } from 'react';
import { DISTRIBUTORS } from '../data/flavors';
import { DistributorPartner } from '../types';
import { Building2, X, Search, CheckCircle2, Send, MapPin, Clock, Filter } from 'lucide-react';

interface DistributorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestSample: () => void;
}

export const DistributorsModal: React.FC<DistributorsModalProps> = ({
  isOpen,
  onClose,
  onRequestSample,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  if (!isOpen) return null;

  const regions = ['All', 'United Kingdom & Ireland', 'Northern Europe & Scandinavia', 'Central Europe (DACH)', 'North America (East Coast)', 'North America (West Coast)', 'Middle East'];

  const filteredDistributors = DISTRIBUTORS.filter((d) => {
    const matchesRegion = selectedRegion === 'All' || d.region === selectedRegion;
    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.territory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#070d1a] border border-white/20 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl text-white relative overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 sm:p-8 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-wider text-white">
                Authorized Distribution Partners
              </h3>
              <p className="text-xs text-neutral-400">
                Direct trade accounts, bonded warehouses, and wholesale dispatch hubs.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 sm:p-6 bg-white/[0.02] border-b border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-center">
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search partner or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Region Filter */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <Filter className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-black/60 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              {regions.map((r) => (
                <option key={r} value={r} className="bg-[#0b1324] text-white">
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Distributor Cards List */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDistributors.map((dist) => (
            <div
              key={dist.id}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-bold text-base text-white">{dist.name}</h4>
                  <span
                    className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      dist.status === 'Accepting Accounts'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : dist.status === 'High Demand'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    }`}
                  >
                    {dist.status}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-blue-400 font-semibold mb-2">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{dist.region}</span>
                </div>

                <p className="text-xs text-neutral-300 mb-3">
                  <strong className="text-neutral-400">Territory:</strong> {dist.territory}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-neutral-500" />
                  Lead time: {dist.leadTime}
                </span>
                <span className="font-bold text-neutral-300 px-2 py-0.5 rounded bg-white/5">
                  {dist.type}
                </span>
              </div>
            </div>
          ))}

          {filteredDistributors.length === 0 && (
            <div className="col-span-2 text-center py-12 text-neutral-400">
              <p className="text-sm">No distributor partners match your current filter.</p>
              <button
                onClick={() => {
                  setSelectedRegion('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs text-blue-400 underline font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-white/[0.02] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-400 text-center sm:text-left">
            Need a direct container or custom private cellar allocation?
          </p>
          <button
            onClick={() => {
              onClose();
              onRequestSample();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-900/50"
          >
            Apply for Trade Account & Sample Case &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
