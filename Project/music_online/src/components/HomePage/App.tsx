import Header from "./Header"
import Sidebar from "./Sidebar"
import Arrow from "./Arrow"
import Banner from "./Banner"
import Footer from "./Footer"
import Container from "./Container"
function App() {
  return (
    <>
      <div className=" bg-[#14182A] w-[1520px] h-[3781px]">
        <Header />
        <Sidebar/>
        <Arrow/>
        <Banner/>
        <Container/>
        <Footer/>
      </div>
    </>
  )
}

export default App
