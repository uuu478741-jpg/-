// キャンバスの設定
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// キャンバスのサイズ
canvas.width = 480;
canvas.height = 320;

// ゲームが開始されたかどうかを管理する変数（最初は false = 開始前）
let isGameActive = false;

// 豆知識のリスト（ここを書き換えて、好きな豆知識を増やせます！）
const triviaList = [
    "羽曳野市の特産品には、「ぶどう」がある",
    "羽曳野市の特産品には、「ワイン」がある",
    "羽曳野市の特産品には、「イチジク」がある",
    "羽曳野市の特産品には、「牛肉」がある",
    "羽曳野市の特産品には、「油かす」がある",
    "羽曳野市の特産品には、「梅酒」がある",
    "世界遺産「百舌鳥・古市古墳群」の一部は、羽曳野市にある",
    "羽曳野市の名前は、「白鳥伝説」に由来している",
    "ヤマトタケルは、古代日本の神話に登場する英雄である",
    "ヤマトタケルは、「武勇・開運」などの神として信仰されている",
    "峰塚古墳から日本最大の木製埴輪が発見されている",
    "日本遺産に認定されている「竹内街道」は、羽曳野市にある",
    "羽曳野市は、豊かな自然と歴史的名所に恵まれた街である",
    "羽曳野市には、１００基以上の古墳がある",
    "「応神天皇陵古墳」は、日本で２番目に大きな古墳である",
    "埴輪は、悪い霊が入ってこないようにする役割があったと考えられている",
    "２０１９年に「百舌鳥・古市古墳群」は、世界遺産に登録された。",
    "羽曳野市は、旧石器時代から人が住んでいた痕跡がある",
    "羽曳野市から出土した「水鳥形埴輪」は国の重要文化財に指定されている",
    "羽曳野市は、昭和３４年の１９５９年１月１５日に誕生した"
];

// ボールの設定
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 10,
    speedX: 4,
    speedY: 4
};

// パドルの設定
const paddle = {
    width: 75,
    height: 10,
    x: (canvas.width - 75) / 2
};

// HTMLの要素をJavaScriptで読み込む
const startButton = document.getElementById('startButton');
const triviaBox = document.getElementById('triviaBox');

// スタートボタンがクリックされた時の処理
startButton.addEventListener('click', () => {
    isGameActive = true;             // ゲームを「開始」状態にする
    startButton.classList.add('hidden'); // ボタンを画面から隠す
});

// パドルの移動を画面全体のマウス位置に合わせる（windowに変更）
window.addEventListener('mousemove', (e) => {
    // Canvasの左端からの相対的なマウス位置を計算
    const rect = canvas.getBoundingClientRect();
    let mouseX = e.clientX - rect.left;
    
    if (mouseX > paddle.width / 2 && mouseX < canvas.width - paddle.width / 2) {
        paddle.x = mouseX - paddle.width / 2;
    }
});

// ゲームの更新と描画
function gameLoop() {
    // 背景の描画
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ボールの描画
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#ff0000";
    ctx.fill();
    ctx.closePath();

    // パドルの描画
    ctx.beginPath();
    ctx.rect(paddle.x, canvas.height - paddle.height, paddle.width, paddle.height);
    ctx.fillStyle = "#00ff00";
    ctx.fill();
    ctx.closePath();

    // ゲームが開始されている時だけ、ボールを動かして当たり判定を行う
    if (isGameActive) {
        // ボールの移動
        ball.x += ball.speedX;
        ball.y += ball.speedY;

        // ボールが壁に当たったときの処理
        if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
            ball.speedX = -ball.speedX;
        }
        
        // 【修正】上の壁に当たったときの処理
        if (ball.y - ball.radius < 0) {
            ball.speedY = -ball.speedY;

            // 上の壁に当たったら、豆知識リストからランダムに1つ選んで表示する
            const randomIndex = Math.floor(Math.random() * triviaList.length);
            triviaBox.innerText = triviaList[randomIndex];
        }

        // ボールがパドルに当たったときの処理
        if (ball.y + ball.radius > canvas.height - paddle.height && ball.x > paddle.x && ball.x < paddle.x + paddle.width) {
            ball.speedY = -ball.speedY;
        }

        // ボールが下に落ちたときの処理
        if (ball.y + ball.radius > canvas.height) {
            alert("ゲームオーバー!");
            
            // ゲームオーバー時に、もう一度スタート画面（ボタン表示）に戻す処理
            isGameActive = false;
            startButton.classList.remove('hidden'); // ボタンを再表示する

            ball.x = canvas.width / 2;
            ball.y = canvas.height / 2;
            ball.speedX = 4;
            ball.speedY = 4;
        }
    }

    // ゲームを再描画（ループ自体は常に回しておき、パドルとボールの初期位置は表示させておく）
    requestAnimationFrame(gameLoop);
}

// ゲームの開始（最初の描画だけ開始し、ボタンが押されるのを待つ）
gameLoop();