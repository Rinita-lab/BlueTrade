const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {

  const base =
    "rounded-lg font-medium transition-all duration-200 flex items-center justify-center";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
    secondary:
      "bg-gray-800 text-white hover:bg-gray-700",
    outline:
      "border border-gray-700 text-gray-300 hover:bg-gray-800",
    danger:
      "bg-red-500 text-white hover:bg-red-600",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;