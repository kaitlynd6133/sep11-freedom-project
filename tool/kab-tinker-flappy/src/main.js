
import kaboom from "kaboom"

kaboom()

loadSprite("bean", "/sprites/bean.png")
loadSound("score", "/examples/sounds/score.mp3")
loadSound("wooosh", "/examples/sounds/wooosh.mp3")
loadSound("hit", "/examples/sounds/hit.mp3")

setGravity(3200)

scene("game", () => {

    const PIPE_OPEN = 240
    const PIPE_MIN = 60
    const JUMP_FORCE = 800
    const SPEED = 320
    const CEILING = -60

    let score = 0

    const bean = add([
        sprite("bean"),
        pos(width() / 4, 0),
        area(),
        body(),
    ])

    bean.onUpdate(() => {
        if (bean.pos.y >= height() || bean.pos.y <= CEILING) {
            go("lose", score)
        }
    })
    // jump
	onKeyPress("space", () => {
		bean.jump(JUMP_FORCE)
		play("wooosh")
	})

	onGamepadButtonPress("south", () => {
		bean.jump(JUMP_FORCE)
		play("wooosh")
	})
	// mobile
	onClick(() => {
		bean.jump(JUMP_FORCE)
		play("wooosh")
	})
	function spawnPipe() {
    
    	// calculate pipe positions
		const h1 = rand(PIPE_MIN, height() - PIPE_MIN - PIPE_OPEN)
		const h2 = height() - h1 - PIPE_OPEN

		add([
			pos(width(), 0),
			rect(64, h1),
			color(0, 127, 255),
			outline(4),
			area(),
			move(LEFT, SPEED),
			offscreen({ destroy: true }),
			"pipe",

        ])

		add([
			pos(width(), h1 + PIPE_OPEN),
			rect(64, h2),
			color(0, 127, 255),
			outline(4),
			area(),
			move(LEFT, SPEED),
			offscreen({ destroy: true }),
			// give it tags to easier define behaviors see below
			"pipe",
			// raw obj just assigns every field to the game obj
			{ passed: false },
		])
	}
	loop(1.5, () => {
    spawnPipe()
})

	// callback when bean onCollide with objects with tag "pipe"
	bean.onCollide("pipe", () => {
		go("lose", score)
		play("hit")
		addKaboom(bean.pos)
	})
})


go("game")