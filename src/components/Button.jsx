const Button = ({ text, className }) => {
  return (
    <button
      className={`px-6.25 py-3.75 bg-[#243049] rounded-[10px] text-[#F1F5F9] ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
