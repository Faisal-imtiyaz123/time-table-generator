export const FloatingOrbs = () => {
  return (
    <>
      <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-blue-400/30 blur-sm animate-float-slow"></div>
      <div className="absolute -bottom-2 -right-2 w-3 h-3 rounded-full bg-purple-500/30 blur-sm animate-float-slower"></div>
      <div className="absolute top-1/2 -right-3 w-2 h-2 rounded-full bg-pink-400/20 blur-sm animate-float-medium"></div>
    </>
  );
};
