import React from 'react'
import link1 from "./components/Kantara_Wooo_Sound.mp3";
import link2 from "./components/OG.mp3";
import AudioComp from "./components/AudioComp";

const App = () => {
    const audioArr = [
        {
            movie_name:"kantara",
            link:link1,
            imgURL:"https://i0.wp.com/whatsonsidsmind.com/wp-content/uploads/2024/08/38c27-kantara-poster-1-1.jpeg?fit=900%2C900&ssl=1",
        },
        {
            movie_name:"Tumbad",
            link:link2,
            imgURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRaPY-EOvpJzl8TNjdE53f7TC6KbqGgGYs2w&s",
        }
    ]
  return (
    <div>
      <AudioComp audioArr = {audioArr}/>
    </div>
  )
}

export default App
