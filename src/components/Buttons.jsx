const variantStyles = {
  primary: "bg-blue-500 text-white rounded-xl ",
  secondary: "bg-red-500 text-white rounded-xl ",
  tertiary: "bg-green-500 text-white rounded-xl ",
};

const sizeStyles = {
  small: "text-sm px-2 py-1",
  medium: "text-base px-4 py-2",
  large: "text-lg px-6 py-3",
};

const baseClasses =
  "font-bold hover:scale-105 transition-transform duration-300 cursor-pointer";

const Buttons = ({ title, variant, size, className, onClick }) => {
  return (
    <div>
      <button
        className={`${variantStyles[variant]} ${baseClasses} ${sizeStyles[size]} ${className} }`}
        onClick={onClick}
      >
        {title}
      </button>
    </div>
  );
};

export default Buttons;
