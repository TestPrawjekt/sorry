
const images = document.querySelectorAll(".gallery-img")

const overlay = document.getElementById("letterOverlay")
const closeBtn = document.getElementById("closeBtn")
const letterContent = document.getElementById("letterContent")

let currentAudio = null



// LETTER CONTENT

const letters = [

`<h2>A Day I'll Treasure</h2>
<p>I still remember this day fondly. When I was waiting for you at La Maison Punjab, I couldn't help but feel restless because I was going to see you again. When you arrived, I was so happy. We had a great conversation back then, too. It felt so heartwarming to see you laugh and enjoy yourself. I wish I could see it every day. I was also taken aback when you gave me your gift. I almost felt undeserving because my prior gift was only a clover keychain and a poorly written letter. 

<br><br>When we went to the photobooth, I couldn't stress how beautiful you looked to the point of skin discoloration, and I was shaking out of the nervousness of having you so close to me. It was the same feeling I had when we were walking to the tiny wagon, and you were holding my forearm. Accordingly, I felt honored to have you introduce me to your friends. I also felt embarrassed that you had to help me get home; that day, I swore to always at least have access to Google Maps to find my way on my own lmao. When I went home, I read your letters… I couldn't have been more ecstatic to know how you feel about me; reading them put the most stupid smile on my face. I keep them as my treasures to this day. 
</p>`,

`<h2>My Unnecessary Doubt</h2>
<p>Valentine's Day. I still remember how stressed I was that day because I underestimated how hard preparations would be – especially because I had told you to leave everything to me. I left to go to Robinsons at 11:00 AM because I couldn't book any reservations online the night prior, as every place was full. I hadn't eaten that whole afternoon, trying to look for a place physically. Moreover, the flower provider was also late. In the end, we just ate at a familiar place. Additionally, it was raining, so the plan to go to the Tiny Wagon was looking very bad. 

<br><br> At that point, I was ashamed because things didn't go as planned. I had wished to bring you the flowers upon your arrival and show you to a nice place. Even after all of that, you still went with my plans despite your dislike for crowded places and the hot weather. We still talked and laughed about things. The photobooth session we had that day, my mind could barely function because you were so close to my face. You looked so beautiful in your outfit, especially with the flowers – I was frustrated with myself because I couldn't say it to you directly. 

<br><br> When I got home and opened your gifts, I was so happy, but felt like I could've done something better for you that day. When I read your letter… for the first time in how many years, I cried – out of joy and guilt because I still was reluctant to say I loved you, thinking you might think it was too rushed if I did, and yet there you were, laying it all out to me in such elegant handwriting. Pathetic, right? 
</p>`,

`<h2>Last Time I Made You Smile</h2>
<p>Our first monthsary. I believe this was roughly the time when I kept spiraling. I was nervous because the flowers didn't look as I expected. To my relief, we had a great conversation. I loved seeing you smile and laugh as we played Jenga –  I had always wanted to sustain it every time we met. I was so happy to see you again.
<br><br>I'm very terrible at showing it, but I appreciate you. I'm thankful every day that I get to be by your side. I long to be the person who always makes you smile.
</p>`,

`<h2>My Inadequacy</h2>
<p>This is the ugliest part of me. The one who studies instead of feeling. If I could verbalize it, it would be something like the thought of not understanding something terrifies me down to my bones. I had thought that if I had studied your reactions or asked you for input, I could eventually find a way to fix everything and treat you better. Sadly, I failed to realize early that that was the very thing that drained you and made me appear distant. 

<br><br>I remember I made a promise to you – “I still have  a lot to learn, but I promise I'll treat you well.” 

<br><br>So much for that. I've gone and made you cry instead. 

<br><br>Fiona. Sorry. I feel terrible knowing I hurt you. I'm sorry for my indecisiveness and lack of direction. I’m sorry for making you question my love. A million times, sorry. I love you. I genuinely do. I’ll work better to show it better...because more than I fear not understanding, I fear hurting you most. If I want to build this relationship with you, I have to change. I won't ask you to believe me or forgive me, but I will atone.
</p>`

]



// SONG FILES

const songs = [
"Need.mp3",
"Statue.mp3",
"Mad.mp3",
"Years.mp3"
]



// IMAGE CLICK

images.forEach(img => {

img.addEventListener("click", ()=>{

const i = img.dataset.index

overlay.classList.add("show")

letterContent.innerHTML = letters[i]


// STOP CURRENT MUSIC
if(currentAudio){
currentAudio.pause()
currentAudio.currentTime = 0
}


// PLAY NEW SONG
currentAudio = new Audio(songs[i])
currentAudio.loop = true
currentAudio.play()

})

})



// CLOSE LETTER

closeBtn.onclick = ()=>{

overlay.classList.remove("show")

}
