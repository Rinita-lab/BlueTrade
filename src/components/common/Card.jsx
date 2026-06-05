const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`
        bg-gray-900 
        rounded-xl 
        p-4
        border border-gray-800 
        shadow-sm 
        transition-all duration-300 
        hover:shadow-lg 
        hover:border-blue-500/30
        ${className}
      `}
    >
      {children}
    </div>
  );
}; 

export default Card;