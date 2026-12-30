import { useState } from "react"
import Pseudo from "./Pseudo"
import Password from "./Password"
import Confirmation from "./Confirmation"

export default function Validation (){
    const [inputsStates, setInputsStates] = useState ({
        pseudo: "",
        password: "",
        passwordConfirmation: ""
    })
    const [showValidation, setShowValidation] = useState ({
        pseudo: false,
        password: false,
        passwordConfirmation: false
    })
    console.log(inputsStates)
    function handleSubmit(e){
        e.preventDefault()
    }
    
    return(
        <form action="" className="max-w-xl mx-auto border p-10 rounded">
            <p className="text-slate-100 text-xl mb-6">Créer votre nom d'utilisateur et votre mot de passe</p>
            <Pseudo 
            inputsStates={inputsStates}
            setInputsStates={setInputsStates}
            showValidation={showValidation}
            />
            <Password 
            inputsStates={inputsStates}
            setInputsStates={setInputsStates}
            showValidation={showValidation}
            />
            <Confirmation 
            inputsStates={inputsStates}
            setInputsStates={setInputsStates}
            showValidation={showValidation}
            />
            <button className="mt-10 bg-slate-100 px-4 py-2 min-w-[124px]">
                Valider
            </button>
        </form>
    )
}