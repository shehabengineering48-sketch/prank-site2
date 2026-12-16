window.scrollTo(0, 0);

// 1) تسجيل الدخول في index.html
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("errorMsg");

const VALID_USER = "love";
const VALID_PASS = "2011/1/1";

if (loginForm && usernameInput && passwordInput) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const userValue = usernameInput.value.trim();
    const passValue = passwordInput.value.trim();

    if (userValue === VALID_USER && passValue === VALID_PASS) {
      if (errorMsg) errorMsg.textContent = "";
      window.location.href = "page2.html";
    } else if (errorMsg) {
      errorMsg.textContent = "اسم المستخدم أو كلمة المرور غير صحيحة، جرّب تاني.";
    }
  });
}

// 2) زر إظهار/إخفاء كلمة المرور في index.html
const togglePasswordBtn = document.getElementById("togglePassword");
const eyeClosed = document.getElementById("eyeClosed");
const eyeOpen = document.getElementById("eyeOpen");

if (togglePasswordBtn && passwordInput && eyeClosed && eyeOpen) {
  togglePasswordBtn.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";

    if (isHidden) {
      passwordInput.type = "text";
      eyeClosed.classList.add("hidden-icon");
      eyeOpen.classList.remove("hidden-icon");
      togglePasswordBtn.setAttribute("aria-pressed", "true");
    } else {
      passwordInput.type = "password";
      eyeOpen.classList.add("hidden-icon");
      eyeClosed.classList.remove("hidden-icon");
      togglePasswordBtn.setAttribute("aria-pressed", "false");
    }
  });
}

// 3) كتابة الرسالة حرف بحرف في page2.html
const loveMessageEl = document.getElementById("loveMessage");

if (loveMessageEl) {
  const messageText =
    "من أول لحظة دخلت فيها دنيتي، كان يوم جامدوأجمل واحلي . كل كلمة هنا معمولة عشان تفكرك إن وجودك بيفرق، وإن التفاصيل الصغيرة اللي بيننا هي أحلى حاجة بجد بحب ايامك وكل حاجة بحبك وبحب كل حاجةفيكي حرفياا ربنا يخليكي ليا ونكمل حياتنا مع بعض منسيبش بعض ابدا.";

  let index = 0;
  const typingSpeed = 45;

  function typeWriter() {
    if (index < messageText.length) {
      loveMessageEl.textContent += messageText.charAt(index);
      index++;
      setTimeout(typeWriter, typingSpeed);
    }
  }

  typeWriter();
}

// 4) منع تداخل الأغنيتين مع بعض في gift.html
const featureSongs = document.querySelectorAll(".feature-song");

if (featureSongs.length > 0) {
  featureSongs.forEach(function (song) {
    song.addEventListener("play", function () {
      featureSongs.forEach(function (otherSong) {
        if (otherSong !== song && !otherSong.paused) {
          otherSong.pause();
        }
      });
    });
  });
}
