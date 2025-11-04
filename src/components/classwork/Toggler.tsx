import { useState } from "react";



function Toggler(){
    const [isOn, setIsOn] = useState(false);



        return(

            <div>
                <button onClick={() => setIsOn(!isOn)}>
                    Toggler
                </button>
                <h3>Status {isOn ? 'On' : 'Off'}</h3>
               { isOn && (<div style={{backgroundColor: 'yellow'}}>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </div>)}
            </div>
        )
}

export default Toggler;