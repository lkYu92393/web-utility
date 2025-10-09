class GravityBallPage {
    #host = null;
    #title = null;
    #pageEle = null;
    ctx = null;
    intervalRef = null;
    t = 0;
    x = 0;
    y = 30 * (1 + Math.random());
    dx = 10 * (Math.random() - 0.5);
    dy = 10 * (Math.random() - 0.5);
    envSetting = {
        elasticConstant: 1,
        airFrictionConstant: 0.03,
        width: 600,
        height: 600,
        dt: 10,
        ddx: 0,
        ddy: 10,
        ballRadius: 10,
    }

    constructor(cssSelector) {
        const hostEle = document.querySelector(cssSelector);
        this.#host = hostEle;
        this.#title = "Ball Under Gravity";
        this.#initializeEnvSetting();
        this.#createPageEle();
    }

    #createPageEle() {
        this.#pageEle = document.createElement('div');
        const containerEle = document.createElement('div');
        containerEle.style = "display:flex;";
        containerEle.innerHTML = `
        <canvas id="myCanvas" width="${this.envSetting.width}" height="${this.envSetting.height}"></canvas>
        `;
        this.#pageEle.appendChild(containerEle);
    }

    #initializeEnvSetting() {
        this.x = this.envSetting.width / 2;
    }

    get_current_speed(ds, dds) {
        return ds + ((dds - this.envSetting.airFrictionConstant * Math.sign(ds) * ds ** 2) * this.envSetting.dt) / 1000
    };

    draw_current_frame() {
        this.ctx.clearRect(0, 0, this.envSetting.width, this.envSetting.height);
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.envSetting.ballRadius, 0, Math.PI * 2);
        this.ctx.fillStyle = "#0095DD";
        this.ctx.fill();
        this.ctx.closePath();
    };

    draw(that) {
        console.log("Run draw");
        that.draw_current_frame();
  
        that.t += that.envSetting.dt;
        that.dy = that.get_current_speed(that.dy, that.envSetting.ddy);
        that.dx = that.get_current_speed(that.dx, that.envSetting.ddx);
  
        if (that.y >= that.ctx.canvas.height - that.envSetting.ballRadius) {
            that.dy = -that.envSetting.elasticConstant * that.dy;
        }
        if (that.x <= that.envSetting.ballRadius || that.x >= that.ctx.canvas.width - that.envSetting.ballRadius) {
            that.dx = -that.envSetting.elastic_constant * that.dx;
        }
  
        that.x += that.dx;
        that.y += that.dy;
    }

    attach() {
        document.querySelector('title').textContent = this.#title;
        this.#host.appendChild(this.#pageEle);
        const canvas = document.getElementById("myCanvas");
        this.ctx = canvas.getContext("2d");
        this.intervalRef = setInterval(() => {
            this.draw(this);
        }, this.envSetting.dt);
        history.pushState({}, null, "#gravityBall");
    }

    detach() {
        clearInterval(this.intervalRef);
        this.#host.innerHTML = '';
    }
}

classPage.gravityBall = GravityBallPage;