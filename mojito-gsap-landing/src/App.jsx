import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP,ScrollTrigger,SplitText);

const App = () => {
    return (
        <div className="flex-row-center h-screen">
            <h1 className="text-3xl text-indigo-300">Hello, GSAP!</h1>
        </div>
    )
}

export default App