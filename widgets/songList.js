'use client'


import { Song } from "./song";



export const SongList = ({songs}) =>{
    return(
        <div className="w-full bg-white p-3 flex flex-col rounded-xl gap-2.5 ">
            {songs.map((track) => 
                (<Song key={track.id} {...track}/>)
            )}
        </div>
    )
}