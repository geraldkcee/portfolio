export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="absolute inset-0 grid-noise opacity-60" />
      <div
        className="absolute -left-40 top-[-10%] h-[36rem] w-[36rem] rounded-full opacity-25 blur-[110px] animate-float"
        style={{ background: 'radial-gradient(circle, #C99A5B 0%, transparent 70%)' }}
      />
      <div
        className="absolute right-[-12rem] top-[20%] h-[30rem] w-[30rem] rounded-full opacity-20 blur-[110px] animate-float"
        style={{ background: 'radial-gradient(circle, #5EEAD4 0%, transparent 70%)', animationDelay: '2s' }}
      />
      <div
        className="absolute left-1/4 bottom-[-10%] h-[28rem] w-[28rem] rounded-full opacity-[0.15] blur-[110px] animate-float"
        style={{ background: 'radial-gradient(circle, #C99A5B 0%, transparent 70%)', animationDelay: '4s' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
