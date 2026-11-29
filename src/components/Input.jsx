const Input = ({
  id,
  placeholder = "",
  type = "text",
  value,
  onChange = () => {},
  isDisable = false,
  readOnly = false,
}) => {
  return (
    <input
      id={id}
      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={isDisable}
      readOnly={readOnly}
    />
  );
};

export default Input;
