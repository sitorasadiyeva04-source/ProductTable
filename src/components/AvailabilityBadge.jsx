
function AvailabilityBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-semibold ${
        status === "In Stock"
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {status}
    </span>
  );
}

export default AvailabilityBadge;
