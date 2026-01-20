// DOM Elements
const sections = {
    teacherGuide: document.getElementById('teacher-guide'),
    gameIntro: document.getElementById('game-intro'),
    mission1: document.getElementById('mission-1'),
    mission2: document.getElementById('mission-2'),
    mission3: document.getElementById('mission-3'),
    reward: document.getElementById('reward')
};

// State
let currentState = 'teacherGuide';

// Transition Functions
function hideAllSections() {
    Object.values(sections).forEach(section => {
        section.classList.add('hidden');
        section.classList.remove('active');
    });
}

function showSection(sectionId) {
    hideAllSections();
    const target = sections[sectionId];
    if (target) {
        target.classList.remove('hidden');
        target.classList.add('active');
    }
}

function startGame() {
    showSection('gameIntro');
}

function goToMission(missionNum) {
    if (missionNum === 1) showSection('mission1');
    else if (missionNum === 2) showSection('mission2');
    else if (missionNum === 3) showSection('mission3');
    else if (missionNum === 4) showSection('reward');
}

function nextStep(nextMissionNum) {
    goToMission(nextMissionNum);
}


// --- Mission 1 Logic (Quiz) ---
function checkAnswer(questionNum, isTrue) {
    const feedbackEl = document.getElementById('feedback-m1');
    const msgEl = feedbackEl.querySelector('.feedback-msg');
    const nextBtn = feedbackEl.querySelector('.btn-next');

    // Question: "늑대가 '후~' 하고 불었더니 벽돌 집이 날아갔다." -> False
    const correctAnswer = false;

    feedbackEl.classList.remove('hidden');

    if (isTrue === correctAnswer) {
        msgEl.textContent = "딩동댕! 맞아요! 벽돌 집은 끄떡없어요. 🧱💪";
        msgEl.style.color = "#4CAF50";
        nextBtn.classList.remove('hidden');
    } else {
        msgEl.textContent = "어머, 다시 생각해볼까요? 벽돌음 엄청 튼튼한데요? 🤔";
        msgEl.style.color = "#F44336";
        nextBtn.classList.add('hidden');
    }
}

// --- Mission 2 Logic (Math) ---
function checkMath(answer) {
    const feedbackEl = document.getElementById('feedback-m2');
    const msgEl = feedbackEl.querySelector('.feedback-msg');
    const nextBtn = feedbackEl.querySelector('.btn-next');

    // We have 6 bricks in the HTML
    const correctAnswer = 6;

    feedbackEl.classList.remove('hidden');

    if (answer === correctAnswer) {
        msgEl.textContent = "정답! 벽돌 6개를 모두 찾았어요! 👏👏";
        msgEl.style.color = "#4CAF50";
        nextBtn.classList.remove('hidden');
    } else {
        msgEl.textContent = "다시 한번 천천히 세어볼까요? 하나.. 둘.. 🧱";
        msgEl.style.color = "#F44336";
        nextBtn.classList.add('hidden');
    }
}

// --- Mission 3 Logic (Writing) ---
function checkWord() {
    const input = document.getElementById('word-input');
    const feedbackEl = document.getElementById('feedback-m3');
    const msgEl = feedbackEl.querySelector('.feedback-msg');
    const nextBtn = feedbackEl.querySelector('.btn-next');

    const target = "벽돌집";

    if (input.value.trim() === target) {
        feedbackEl.classList.remove('hidden');
        msgEl.innerHTML = "성공! 아주 튼튼한 벽돌집이 완성되었어요! 🏡✨";
        msgEl.style.color = "#673AB7";
        nextBtn.classList.remove('hidden');
    } else {
        feedbackEl.classList.remove('hidden');
        msgEl.textContent = "글자를 다시 확인해보세요. '벽돌집'";
        msgEl.style.color = "#F44336";
        nextBtn.classList.add('hidden');
    }
}

// --- Reward Logic ---
const fortuneMessages = [
    "부지런히 노력하면 멋진 결과가 기다려요! 👍",
    "친구의 어려움을 보면 먼저 도와주세요! 🤝",
    "천천히 꼼꼼하게 하는 것이 중요해요! 🐢",
    "힘든 일이 있어도 포기하지 않는 용기! 💪",
    "가족과 함께 맛있는 밥을 먹으며 사랑해라고 말해요! ❤️",
    "약속 시간을 잘 지키는 멋진 어린이가 됩시다! ⏰"
];

function openCookie() {
    const cookieWrapper = document.getElementById('cookie-wrapper');
    const messageArea = document.getElementById('fortune-message');
    const fortuneText = document.getElementById('fortune-text');

    if (cookieWrapper.classList.contains('opened')) return;

    // Animate break
    cookieWrapper.classList.remove('closed');
    cookieWrapper.innerHTML = "✨ 바사삭! ✨";
    cookieWrapper.classList.add('opened');

    setTimeout(() => {
        // Random message
        const randomIndex = Math.floor(Math.random() * fortuneMessages.length);
        fortuneText.textContent = fortuneMessages[randomIndex];

        messageArea.classList.remove('hidden');
        messageArea.style.animation = "popIn 0.5s forwards";
    }, 500);
}

// Add Enter key support for Mission 3
document.getElementById('word-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkWord();
    }
});
