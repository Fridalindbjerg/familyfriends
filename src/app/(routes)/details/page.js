import Link from "next/link";
import Petlist from "./components/Petlist";


const detail = () => {
    return ( 
        <>
        
    <Link href="/">
    <h1>
        link til homepage 
    </h1>
    
        <Petlist/>
    </Link>
    </>
        );

}
 
export default detail;