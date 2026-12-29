import React, { useState } from 'react';

// Semester grade = weighted average of quarter grades + final exam.
// Presets are arithmetic patterns, not any school's official policy.
const PRESETS = {
  '40/40/20': [40, 40, 20],
  '37.5/37.5/25': [37.5, 37.5, 25],
  '45/45/10': [45, 45, 10],
  '50/50/0': [50, 50, 0],
};

const SemesterGradeCalculator = () => {
  const [grades, setGrades] = useState(['', '', '']);
  const [weights, setWeights] = useState(PRESETS['40/40/20']);
  const labels = ['Quarter 1 grade (%)', 'Quarter 2 grade (%)', 'Final exam grade (%) — leave blank if not taken yet'];

  const applyPreset = (key) => setWeights(PRESETS[key]);

  const parts = grades
    .map((g, i) => ({ grade: parseFloat(g), weight: parseFloat(weights[i]) }))
    .filter((p) => !isNaN(p.grade) && !isNaN(p.weight) && p.weight > 0);
  const totalWeight = parts.reduce((sum, p) => sum + p.weight, 0);
  const result = totalWeight > 0
    ? (parts.reduce((sum, p) => sum + p.grade * p.weight, 0) / totalWeight)
    : null;
  const examBlank = grades[2] === '' && parts.length > 0;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 mt-8">
      <h3 className="text-2xl font-bold text-[#0a2351] mb-2">Semester grade calculator: quarters + final exam</h3>
      <p className="text-gray-500 mb-6">
        Pick your school&apos;s weighting pattern, then enter each grade. If the final exam is still
        blank, the result is your grade on the part of the semester marked so far — the blank is
        left out, never counted as zero.
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.keys(PRESETS).map((key) => (
          <button
            key={key}
            onClick={() => applyPreset(key)}
            className="px-4 py-2 rounded-full border border-gray-200 text-sm font-medium hover:border-blue-500 hover:text-blue-600 transition-colors"
          >
            {key}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {labels.map((label, i) => (
          <div key={label} className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">{label}</label>
            <input
              type="number"
              value={grades[i]}
              onChange={(e) => setGrades(grades.map((g, j) => (j === i ? e.target.value : g)))}
              placeholder={i === 2 ? 'e.g. 80' : i === 0 ? 'e.g. 86' : 'e.g. 92'}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors outline-none"
            />
            <label className="block text-xs text-gray-500">
              Weight (%)
              <input
                type="number"
                value={weights[i]}
                onChange={(e) => setWeights(weights.map((w, j) => (j === i ? e.target.value : w)))}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-blue-500 outline-none"
              />
            </label>
          </div>
        ))}
      </div>
      <div className="bg-blue-50 rounded-2xl p-6 mt-8 text-center border border-blue-100">
        {result !== null ? (
          <>
            <p className="text-sm font-medium text-gray-600">
              {examBlank ? 'Your grade so far this semester (final exam not counted yet):' : 'Your semester grade:'}
            </p>
            <p className="text-5xl font-black text-blue-600 mt-2">{result.toFixed(1)}%</p>
          </>
        ) : (
          <p className="text-gray-400 font-medium">Enter your quarter grades to calculate your semester grade.</p>
        )}
      </div>
    </div>
  );
};

export default SemesterGradeCalculator;
