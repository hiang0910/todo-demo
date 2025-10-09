import Header from "../HomePage/Header"
import Sidebar from "../HomePage/Sidebar"
import Arrow from "../HomePage/Arrow"
import Footer from "../HomePage/Footer"
import Container from "./Container"
function Artists() {
  return (
    <>
      <div className=" bg-[#14182A] w-[1520px] h-[2175px]">
        <Header />
        <Sidebar/>
        <Arrow/>
        <Container/>
        <Footer/>
      </div>
   
    </>
  )
}

export default Artists
