export default function Pseudo (){
    return (
        <>
        <label htmlFor="userName" className="text-slate-50">Votre pseudo(3-64 caractères)</label>
        <input type="text" id="userName" className="rounded w-full p-1 mt-2" />
        </>
    )
}