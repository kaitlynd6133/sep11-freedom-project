# Tool Learning Log

## Tool: **Kaboom**

## Project: **Freedom Project**

---

### 10/24/26:
* I visited [Kaboom](https://kaboomjs.com/play?example=add) website 
    * I looked at the code in the playground section of the website which includes different templates for certain things like making [confetti](https://kaboomjs.com/play?example=confetti) show up when pressing space or clicking on the screen 
    * I tried setting up kaboom and testing `addConfetti` in my IDE  
* Challenges
    * I was really confused on how to view my game. Instead of typing in `npm run dev` in my terminal, I typed `http-server` instead
        * Went to Kaboom [Installation](https://kaboomjs.com/doc/setup) part under tutorials and figured it out
* Questions
    * How can I insert images in Kaboom?
        * How can I make the images interactive?
* Next Steps
    * Try tinkering with flappy template
    * Watch tutorial videos on Kaboom to learn more
    * Learn more codes that kaboom have
### 11/2/26:
* I watched a video about [character movement](https://www.youtube.com/watch?v=n-q0pKGhxyw) 
* Here are some things I learned:
    * `loadSprite` loads a character sprite sheet
    * learned different character movements
    * use fuan.play to make the character be able to move
    * use `speed` to adjust how fast the character will be going
    * use `onKeysDown` to make the charcter move when pressing arrow keys
* tried the same thing on my IDE and scanned through the code then tested it 
* Replaced the bean sprite with a cat
* Challenges
    * was extremely confused when watching the video
        * replayed some parts of the video a couple of times to understand it
    * kept having two copies of the cat
        * realized i put `playeradd` two times
* Next steps
    * tinker with flappy template
    * see how the codes work on there
    * try to watch more videos
    
### 11/22/26:
* I went on the [Kaboom](https://kaboomjs.com/play?example=add) website 
    * I figured out how to change the background color and the size of my sprite by going on the [tween](https://kaboomjs.com/play?example=tween) page in their playground section
    * After that I went on flappy and skim through the code
    * I created another folder to tinker with the flappy code 
    * I tinkered with a small section of the code
        * I learned that `setGravity` controls how strongly an object falls
* Challenges
    * The code gave me a headache to look at and it was overwelming so i broke up a chunk of the code and only focused on one part
    * At first I couldn't see my bean sprite falling then I realized at the end of the code, I have to add `go("game")` to start the game
    * Next steps
        * look at the next chunk of the flappy code and learn more about the functions of each code
        * Maybe watch another video 
### 11/28/26
* I went on the [Kaboom](https://kaboomjs.com/play?example=add) website 
* I went on the flappy section and skimmed through the next chunk of code that I didn't look at last time
* I learned how to make the bean sprite jump whenever I press the space key
    * `onKeyPress("space", ...)` detects when a player presses the spacebar
    * `() => {}`  Contains the actions that happen when space is pressed.
    * `bean.jump(JUMP_FORCE)` makes the bean jump with jump strength
* I use my knowledge on these code and tinkered with it on my IDE
* Challenges
    * I was really confused on what each code does by just looking at it -> I deleted the code and see what changes to know the function of the code
* Next Steps
    * Look at the next chunk of code for flappy birds 
    * Maybe watch a video 
    * Learn more about kaboom codes and its functions
    * Try to add the woosh sound whenever the bean jumps
### 11/30/26
*  I went on the [Kaboom](https://kaboomjs.com/play?example=add) website 
 * I went on the flappy section and skimmed through the next chunk of code that I didn't look at last time
* I learned how to add a pipe that the bean needs to dodge
    * `h1` randomy inputs the height of the pipe
    * `rand()` picks a ramdom number
    * `PIPE_MIN` is the minimum pipe of the hieght
    * `PIPE_OPEN` is the space between two pipes
* I changed some of the numbers and see what the difference is 
* Challenges
    * Still could not figure out how to add the woosh sound
* Next steps
    * Look at the next chunk of code
    * Watch a video on how to add sounds in kaboom to figure out how to add the woosh sound
    * Learn more about kaboom codes for my game
### 12/12/26
### 11/28/26
* I went on the [Kaboom](https://kaboomjs.com/play?example=add) website 
* I added more pipes in my tinkering IDE
* I went on the flappy section and skimmed through the next chunk of code that I didn't look at last time
* I learned about the collision code
    * `.onCollide` detects when the object hits the pipe
    * `() =>` runs the code inside when the collision happens
    * `First })` closes the collision function
    * `Second })` closes the game scene
* Challenges
    * I would keep on getting errors because I would miss putting in a bracket or put an extra one
    * Everything was confusing so it took along time to figure what the code does
    * The pipes would keep on dissapearing
* Next steps
    * look at the next chnk of code
    * Learn more about kaboom codes for my game

<!-- 
* Links you used today (websites, videos, etc)
* Things you tried, progress you made, etc
* Challenges, a-ha moments, etc
* Questions you still have
* What you're going to try next
-->
