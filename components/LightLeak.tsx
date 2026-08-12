export default function LightLeak() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-1/4 -right-1/4 h-[70%] w-[70%] rounded-full animate-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(255,201,120,0.16) 0%, rgba(255,201,120,0.05) 45%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute -bottom-1/4 -left-1/3 h-[60%] w-[60%] rounded-full animate-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(140,58,43,0.10) 0%, transparent 70%)",
          filter: "blur(50px)",
          animationDelay: "3s",
        }}
      />
    </div>
  );
}
