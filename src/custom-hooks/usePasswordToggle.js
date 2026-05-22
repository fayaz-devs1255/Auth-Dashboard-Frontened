import { useState } from "react";

function usePasswordToggle(){
    const [ visible , setVisible ] = useState(false);
    const [services , setServices] = useState(false);

    const toggle =()=>{
        setVisible((v) => !v)

    }

    const inputType = visible ? "text" : "password";
    
    const handleMouseEnter = () => {
    setServices(true);
    };

    const handleMouseLeave = () => {
    setServices(false);
};

    return {
        inputType , visible , toggle , handleMouseEnter , handleMouseLeave ,services
    }

}
export default usePasswordToggle;
