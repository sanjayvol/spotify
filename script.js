

async function getSongs() {

    let a = await fetch("http://127.0.0.1:3000/Desktop/songs/")
    let response = await a.text();
    console.log(response)
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementByTagName("a")
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href)
        }
    }

    return songs
}

// async function main() {
//     let songs = await getSongs()
//     console.log(songs)

//     let songUL = document.querySelector(".songList").getElementsByTagName("ul")
//     for (const song of songs) {
//         songUL.innerHTML = songUL.innerHTML + song;
//     }
// }

// var audio= new Audio(songs[0]);

// audio.addEventListener("loadeddata", () =>{
//     console.log(audio.duration, audio.currentSrc, audio.currentTime)
// });

// //add an eventlistenser for hambuger

// document.querySelector(".hamburger").addEventListener("click", ()=> {
//     document.querySelector(".left").computedStyleMap.left = "0"
// })
// document.querySelector(".close").addEventListener("click", ()=> {
//     document.querySelector(".left").computedStyleMap.left = "-100"
// })



getSongs()