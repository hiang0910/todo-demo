import { FaHome, FaCopy, FaMicrophone, FaBriefcase, FaGem, FaDownload, FaHeart, FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-[591px] w-20 bg-[#1B2039] mt-[-80px] ">
      
      <div className=" mb-10 flex items-center justify-center ">
        <img className="mt-10 " src="./Sidebar/logo.png" alt="" />
      </div>
      <div className="">
        <nav className="" >
          <button className=" flex items-center justify-center w-20 h-[43px] bg-[#1B2039] hover:bg-[#2CC8E5] text-white">
          <FaHome size={20} />
          </button>
          <button className=" flex items-center justify-center w-20 h-[43px] text-white bg-[#1B2039] hover:bg-[#2CC8E5]">
          <FaCopy size={20} /><Link to="../Artists"></Link>
          </button>
          
          <button className=" flex items-center justify-center w-20 h-[43px] text-white bg-[#1B2039] hover:bg-[#2CC8E5]">
          <FaMicrophone size={20} />
          </button>
          <button className=" flex items-center justify-center w-20 h-[43px] text-white bg-[#1B2039] hover:bg-[#2CC8E5]">
          <FaBriefcase size={20} />
          </button>
          <button className="flex items-center justify-center w-20 h-[43px] text-white bg-[#1B2039] hover:bg-[#2CC8E5]">
          <FaGem size={20} />
          </button>
        </nav>
        <nav className="mt-[49px]">
          <button className="flex items-center justify-center w-20 h-[43px] text-white bg-[#1B2039] hover:bg-[#2CC8E5]">
          <FaDownload size={20} />
        </button>
        <button className="flex items-center justify-center w-20 h-[43px] text-white bg-[#1B2039] hover:bg-[#2CC8E5]">
          <FaHeart size={20} />
        </button>
        <button className="flex items-center justify-center w-20 h-[43px] text-white bg-[#1B2039] hover:bg-[#2CC8E5]">
          <FaClock size={20} />
        </button>
        </nav>
      </div>

     
    </div>
  );
};

export default Sidebar;
