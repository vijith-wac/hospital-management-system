// src/components/common/Button.jsx
const Button = ({ children, disabled, ...props }) => (
    <button
      disabled={disabled}
      {...props}
      className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
    >
      {children}
    </button>
  );
  
  export default Button;
  