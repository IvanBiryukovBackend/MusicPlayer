

export const Search = ({func}) =>{
    return(
        <div className="flex justify-center items-center my-6">
            <input 
            placeholder="Search..."
            className="w-full bg-white text-black
                      text-2xl py-3.5 px-5
                      items-center rounded-xl
                      border-none"
            type="text" onChange={func}
            />
        </div>
    )
}