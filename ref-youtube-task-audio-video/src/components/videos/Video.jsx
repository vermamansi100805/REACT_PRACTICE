import React, { useState ,useRef} from 'react'
import VIDEO from "./Video.mp4";
const Video = () => {
  let [play,setPlay] = useState(true)
  console.log(play)
  let videoRef = useRef();//!ref is used for media playback
  let PlayOrPause = () =>{
    setPlay(!play)
    if(play===true){
      videoRef.current.play()
    }else{
      videoRef.current.pause()
    }
  }
  return (
      <>
        <video src={VIDEO} ref={videoRef}></video>
        <button onClick={PlayOrPause}>{play ? "play" : "pause"}</button>
      </>
  )
}

export default Video
