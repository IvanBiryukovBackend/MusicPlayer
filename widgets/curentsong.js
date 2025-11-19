import Image from "next/image";
import picture from "../public/Track1.png";
import like from "../public/Like.svg";
import arrow from "../public/Arrow.svg";
import play from "../public/Play.svg";
import volums from "../public/volums.svg";
import { Title, Artist, Cover } from "../share/ui";
import { useContext } from "react";
import { AudioContext } from "@/app/context/audioContext";

export const CurentSong = () => {
    const { currentTrack, isPlaying, handleToggleAudio } = useContext(AudioContext);
    const { id, preview, title, artists, duration } = currentTrack;

  return (
    <div className="flex py-2.5 px-4 rounded-xl w-full justify-between bg-white mb-3 mt-8">
      <div className="flex flex-1">
        <Cover src={preview} />
        <div className="flex flex-col ml-5">
          <Title children={title} />
          <Artist children={artists} />
        </div>
      </div>
      <div className="flex items-center gap-3 justify-end">
        <Image
          height={25}
          width={25}
          alt="picture1"
          className="w-[25px] h-[25px]"
          src={arrow}
        />
        <div onClick={()=>handleToggleAudio(currentTrack)} className="hover: cursor-pointer">
        {isPlaying ? (
          <i className="bi bi-pause-fill">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="currentColor"
              className="bi bi-pause-fill"
              viewBox="0 0 16 16"
            >
              <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5m5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5" />
            </svg>
          </i>
        ) : (
          <i className="bi bi-play-fill">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="currentColor"
              className="bi bi-play-fill"
              viewBox="0 0 16 16"
            >
              <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393" />
            </svg>
          </i>
        )}
        </div>  
        <Image
          height={25}
          width={25}
          alt="picture1"
          className="rotate-180 w-[25px] h-[25px]"
          src={arrow}
        />
      </div>
      <div className="gap-2.5 flex-1 flex items-center  justify-end">
        <Image
          height={27}
          width={27}
          alt="picture1"
          className="w-[27px] h-[27px]"
          src={like}
        />
        <Image
          height={33}
          width={33}
          alt="picture1"
          className="w-[33px] h-[33px]"
          src={volums}
        />
      </div>
    </div>
  );
};
