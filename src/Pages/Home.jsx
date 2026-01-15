import Container from "../Components/Slider";
import NavBar from "../Components/NavBar";
import LatestCollection from "../Components/LatestCollection";
import BestSeller from "../Components/BestSeller";
import Policy from "../Components/Policy";
import Subscribe from "../Components/Subscribe";
import Footer from "../Components/Footer";
import "../Pages/Home.css"
function Home(){
   return(
    <div>
        <NavBar />,
        <Container />
        <LatestCollection />
        <BestSeller />
        <Policy />
        <Subscribe />
        <Footer />
    </div>
   )
}
export default Home;