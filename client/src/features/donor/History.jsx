const history = [
  { id: 1, hospital: "City Hospital", date: "12 Aug 2026", units: 1 },
  { id: 2, hospital: "Care Hospital", date: "03 Apr 2026", units: 1 },
];

export default function History() {
  return (
    <>
      <h2 className="mb-4 text-2xl font-bold">Donation History</h2>
      <div className="space-y-3">
        {history.map((h) => (
          <div key={h.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="font-semibold">{h.hospital}</p>
            <p className="text-gray-500">{h.date} • {h.units} unit</p>
          </div>
        ))}
      </div>
    </>
  );
}