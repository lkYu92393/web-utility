class BreakoutPage {
    static pagetag = "breakout";
    #host = null;
    #title = null;
    #pageEle = null;
    simulationRef = null;
    pause = true;
    x = 0;
    y = 0;
    dx = 2;
    dy = -2;
    score = 0;
    paddleX = 0;
    envSetting = {
        elasticConstant: 1,
        width: 600,
        height: 400,
        dt: 10,
        ballRadius: 10,

        paddleWidth: 75,
        paddleHeight: 10,
    }

    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "Breakout";
        this.#createPageEle();
        this.initializeSetting();
    }

    #createPageEle() {
        this.#pageEle = document.createElement('div');
        const containerEle = document.createElement('div');
        containerEle.className = 'section';
        containerEle.innerHTML = `
            <div>${this.#title}</div>
        `;
        const contentEle = document.createElement('div');
        contentEle.innerHTML = `
        <div style="display:flex">
            <canvas style="margin:auto;" id="myCanvas" width="${this.envSetting.width}" height="${this.envSetting.height}"></canvas>
        </div>
        `;
        const btnDiv = document.createElement('div');
        btnDiv.style = `display:grid;grid-template-columns:1fr 1fr 1fr`;
        const btnStart = document.createElement('button');
        btnStart.textContent = "Start";
        btnStart.addEventListener('click', () => {
            console.log(this);
            this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
            this.simulationRef = setInterval(() => { this.draw() }, this.envSetting.dt);
        })
        btnDiv.appendChild(btnStart);
        const btnPause = document.createElement('button');
        btnPause.textContent = "Pause";
        btnPause.addEventListener('click', () => {
            console.log(this);
            // if (this.pause) {
            //     this.simulationRef = setInterval(this.draw, this.envSetting.dt);
            // } else {
            //     clearInterval(this.simulationRef);
            //     this.pause = !(this.pause);
            // }
        })
        btnDiv.appendChild(btnPause);
        const btnStop = document.createElement('button');
        btnStop.textContent = "Stop";
        btnStop.addEventListener('click', () => {
            console.log(this);
            clearInterval(this.simulationRef);
            this.resetGame();
        })
        btnDiv.appendChild(btnStop);
        contentEle.prepend(btnDiv);
        
        containerEle.appendChild(contentEle);
        this.#pageEle.appendChild(containerEle);
    }

    initializeSetting() {
        this.paddleX = (this.ctx.canvas.width - this.envSetting.paddleWidth) / 2;
        this.x = this.paddleX + this.envSetting.paddleWidth / 2;
        this.y = this.ctx.canvas.height - this.envSetting.paddleHeight - this.envSetting.ballRadius;
        this.dx = 2;
        this.dy = -2;
    }

    resetGame() {
        this.score = 0;
        x = paddleX + paddleWidth / 2;
        y = canvas.height - paddleHeight - ballRaidus;
        dx = 2;
        dy = -2;
        
        bricks = [];
        for (var c = 0; c < brickColumnCount; c++) {
          bricks[c] = [];
          for (var r = 0; r < brickRowCount; r++) {
            bricks[c][r] = { x: c * (brickWidth + brickPadding) + brickOffsetLeft, y: r * (brickHeight + brickPadding) + brickOffsetTop, status: 1 };
          }
        }
    }

    drawCurrentFrame() {
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.drawBall();
        this.drawPaddle();
        this.drawBricks();
        this.drawScore();
    };

    draw() {
        this.drawCurrentFrame();

        if (this.x + this.dx <= ballRaidus || x + dx >= canvas.width - ballRaidus) {
          dx *= -1;
        }
        if (y + dy <= ballRaidus) {
          dy *= -1;
        }
  
        if (y + dy > canvas.height - ballRaidus) {
          if (x + dx >= paddleX && x + dx <= paddleX + paddleWidth) {
            dy *= -1;
          } else {
            alert("GAME OVER");
            stop_simulation();
          }
        }
        if(score == brickRowCount*brickColumnCount) {
          clearInterval(simulation); // Needed for Chrome to
          drawVictory();
        }
  
        x += dx;
        y += dy;
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        this.#host.appendChild(this.#pageEle);
        const canvas = document.getElementById("myCanvas");
        this.ctx = canvas.getContext("2d");
        history.pushState({}, null, "#breakout")
    }

    detach() {
        this.#host.innerHTML = '';
    }
}

classPage[BreakoutPage.pagetag] = BreakoutPage;