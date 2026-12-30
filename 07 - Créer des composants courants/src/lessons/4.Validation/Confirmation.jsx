export default function Confirmation (){
    return (
        <>
        <label htmlFor="confirmation" className="text-slate-50 inline-block mt-5">
            Confirmez votre mot de passe
        </label>
        <input type="password" id="confirmation" className="rounded w-full p-1 mt-2" />
        </>
    )
}