# Entry 2
##### 12/20/26
## Content
For this project we continued with tinkering on our tool and learning about the codes and its functions in [kaboom](https://kaboomjs.com/). So far I had been focusing on the flappy bird section of the kaboom website. Each week, I've been looking at small chunks of code and analyzing what each part of the code does. I experiement with the code by copying it to my IDE and changing certain parts of the code to see how it affects the game. While i'm doing that, I take down notes on my learning log to remember and keep track of everything like the codes and its functions. 
### Flappy Bird
So here are some example of the code that I currently have in my IDE that Ive experiemented with and learned so far. 
```js
 // jump
	onKeyPress("space", () => {
		bean.jump(JUMP_FORCE)
		play("wooosh")
	})
```
For this part of the code I learned that for `onKeyPress("space", ...)` detects when a player presses the spacebar, `() => {}`  Contains the actions that happen when space is pressed and `bean.jump(JUMP_FORCE)` makes the bean jump with jump strength
```js
const h1 = rand(PIPE_MIN, height() - PIPE_MIN - PIPE_OPEN)
		const h2 = height() - h1 - PIPE_OPEN
```
For this part of the code I learned about how to app beam pipesa: `h1` randomy inputs the height of the pipe, `rand()` picks a ramdom number, `PIPE_MIN` is the minimum pipe of the height, and`PIPE_OPEN` is the space between two pipes
```js
	bean.onCollide("pipe", () => {
		go("lose", score)
		play("hit")
		addKaboom(bean.pos)
	})
```
For this part of the code I learned about collisions:  `.onCollide` detects when the object hits the pipe, `() =>` runs the code inside when the collision happens, `First })` closes the collision function, and `Second })` closes the game scene

## Engineering Design Process
Currently I am still analyzing and tinkering with the flappy bird code that kaboom has and I am almost done with looking at everything. The next thing that I'll probably be working with is learning how to includes sounds in the game and I will also try to watch more videos about Kaboom. I am also thinking about using my current knowledge of all the codes that I learned to make a mini simple game. 
## Skills



[Previous](entry01.md) | [Next](entry03.md)

[Home](../README.md)