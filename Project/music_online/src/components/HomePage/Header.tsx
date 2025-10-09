import { FaSearch   } from "react-icons/fa";
import { IoLanguage } from "react-icons/io5";
const Header = () => {
  return (
    <div className=" bg-[#1B2039] h-20 ml-20 w-auto flex items-center justify-between ">
      <div className="flex items-center">
        <div className="flex items-center  w-[260px] h-10 ml-[30px] rounded-md overflow-hidden shadow border border-gray-200 bg-amber-50">
      {/* Input */}
      <input
        type="text"
        placeholder="Search Music Here.."
        className="flex-1 px-3 text-sm text-gray-600 focus:outline-none "
      />
      {/* Button Search */}
      <button className="w-[46px] h-full bg-[#25C3E7] flex items-center justify-center hover:bg-[#1faed1]">
        <FaSearch className="text-white" size={14} />
      </button>
    </div>
    <span className="text-[#3BC8E7] ml-[35px] text-[15px] leading-6 ">Trending Songs :
</span>
    <span className="text-white ml-1 text-[15px] leading-6 ">
Dream your moments, Until I Met You, Gim</span>
      </div >
      <div className="flex mr-[36px] ">
      <div className="text-white flex items-center text-[15px] leading-6 ml-5 ">Languages <IoLanguage className="w-[16px] h-[15px] ml-4" /> </div>
      <div className="bg-[#3BC8E7] w-[100px] h-[48px] flex justify-center ml-[62px] rounded-2xl"><button>Register</button></div>
      <div className="bg-[#3BC8E7] w-[100px] h-[48px] flex justify-center ml-4 rounded-2xl   "><button>Login</button></div>
      </div>

    </div>
  )
}

export default Header
