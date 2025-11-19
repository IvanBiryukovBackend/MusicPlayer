'use client'

import { CurentSong } from "../../widgets/curentsong";
import { Footer } from "../../widgets/footer";
import { Header } from "../../widgets/header";
import { Search } from "../../widgets/search";
import { SongList } from "../../widgets/songList";
import { useState } from "react";
import tracksList from "./assets/tracksList";
import { AudioProvider } from "./context/audioContext";



const runSearch = (query) =>{
  if(!query){
    return tracksList;
  }

  const lowerCaseQuery = query.toLowerCase();

  return tracksList.filter((track) =>
  track.title.toLowerCase().includes(lowerCaseQuery) ||
  track.artists.toLowerCase().includes(lowerCaseQuery)) 
}

export default function Home() {
  const [tracks, setTracks] = useState(tracksList);
  
  const handleChange = (event) =>{
      const foundTracks = runSearch(event.target.value);
      setTracks(foundTracks);
  };

  return (
    <AudioProvider>
      <div className="min-h-screen flex flex-col">
        <Header></Header>
        <div className="flex flex-col justify-center mx-auto w-[900px]">
          <Search func={handleChange} /> 
          <SongList songs={tracks} />
          <CurentSong />
        </div>
        <Footer></Footer>
      </div>
    </AudioProvider>
  );
}
