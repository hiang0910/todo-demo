import {  FaChevronRight } from "react-icons/fa";

const Arrow= () => {
  return (
    <button
      className="
        absolute 
        left-[60px] top-[373px] 
        flex items-center justify-center 
        w-10 h-10 
        bg-[#1B2039] 
        rounded-[24px] 
        shadow-[0px_0px_24px_6px_rgba(4,4,4,0.2)]
      "
    >
      {/* Icon mũi tên */}
      <FaChevronRight className="w-[9px] h-[13.5px] text-white" />
    </button>
  );
};

export default Arrow;
