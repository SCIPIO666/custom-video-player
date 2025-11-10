const video=document.getElementById("video");
const playPauseBtn= document.getElementById("play-pause");
const stopBtn= document.getElementById("stop");
 const progressBar =document.querySelector(".progress-bar");
 const progress=document.getElementById("progress");
 const time=document.getElementById("timestamp");
 const volume=document.getElementById("volume");
 const fullscreenToggle=document.getElementById("full-screen");
 const speed=document.querySelector(".speed-value");
 const mute=document.getElementById("mute-toggle");

playPauseBtn.addEventListener("click",()=>{
    video.classList.toggle("pause");
    
    if(video.classList.contains("pause")){
        video.play();
        playPauseBtn.innerText="pause";
    }else{
        video.pause();
        playPauseBtn.innerText="play";
    }
});
stopBtn.addEventListener("click",()=>{
    video.pause();
    video.currentTime=0;
});
video.addEventListener("timeupdate",()=>{
     updateTimestamp();
    updateProgressBar();
});
 function getCurrentTime(){
const currentTotalTimeInSec= video.currentTime;
let min=Math.floor(currentTotalTimeInSec/60);
let sec=Math.floor(currentTotalTimeInSec%60);

if(min<10){
    min="0"+min;
}else{
    min=min;
}
if (sec<10){
     sec="0"+sec;
}else{
    sec=sec;
}
return `${min}:${sec}`;
 }
 function getTotalDuration(){
const durationTotalTimeInSec= video.duration;
let min=Math.floor(durationTotalTimeInSec/60);
let sec=Math.floor(durationTotalTimeInSec%60);

if(min<10){
    min="0"+min;
}else{
    min=min;
}
if (sec<10){
     sec="0"+sec;
}else{
    sec=sec;
}
return `${min}:${sec}`;
 }
function updateProgressBar(){
    const percentage=(video.currentTime/video.duration)*100;
    progress.style.width = `${percentage}%`;
   
}
function updateTimestamp(){
     time.textContent =`${getCurrentTime()}/${getTotalDuration()}`;
}

progressBar.addEventListener("click", (e)=>{
    const clickPosition = e.offsetX;
    const width = e.target.offsetWidth;
    const clickPercentage = (clickPosition / width)*100;
    video.currentTime = (clickPercentage * video.duration)/100;
    updateTimestamp();
    updateProgressBar();

});
 
class videoMedia {
    constructor(video,number){
        this.video=video;
        this.number=number;
    }

    fullscreen(){
            this.video.requestFullscreen();
            
    }
    exitFullScreen(){
        document.exitFullscreen()
    }
    mute(){
    this.video.volume=0;
    }
    unmute(){
     this.video.muted=false;
    }
    adjustVolume(){
        this.video.volume=this.number;
    }
   
}

fullscreenToggle.addEventListener("click",()=>{
    let vid=new videoMedia(video,0);
fullscreenToggle.classList.toggle("fullScreen");
if(fullscreenToggle.classList.contains("fullScreen")){
    vid.fullscreen();
}else{
    vid.exitFullScreen();
}
});

speed.addEventListener("input",()=>{
    video.playbackRate=speed.value;
});
video.addEventListener("ratechange",()=>{
     speed.value=playbackRate;
});
volume.addEventListener("input",()=>{
      let vid=new videoMedia(video,volume.value);
vid.adjustVolume();  
});
function saveVolume(){
 const volumeValue=volume.value;
    if(volumeValue>0){
        localStorage.setItem("volume",JSON.stringify(volumeValue));
    }
}
video.addEventListener("volumechange",()=>{
    muteToggle();
   saveVolume();
});
function muteToggle(){
 if(video.volume==0){
        mute.textContent="unmute";
        mute.classList.add("muted");
        volume.style.color="white";

     }else{
         mute.textContent="mute";
        if(mute.classList.contains("muted")){
            mute.classList.remove("muted");
        };
     }
}
mute.addEventListener("click",()=>{
    const storedVolume=JSON.parse(localStorage.getItem("volume"));
if(mute.classList.contains("muted")){
    video.volume=storedVolume;
    volume.value=storedVolume;
}else{
    saveVolume();
    video.volume=0;
    volume.value=0;
    muteToggle();


}
});

