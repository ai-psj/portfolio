(function () {
  'use strict';

  // ========================================
  // 헤더 스크롤 시 스타일
  // ========================================
  var header = document.querySelector('.header');
  function updateHeaderScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // ========================================
  // 모바일 네비게이션 토글
  // ========================================
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  var navLinks = document.querySelectorAll('.nav-link');
  var body = document.body;

  function openNav() {
    navToggle.classList.add('is-open');
    nav.classList.add('is-open');
    body.style.overflow = 'hidden';
    navToggle.setAttribute('aria-label', '메뉴 닫기');
  }

  function closeNav() {
    navToggle.classList.remove('is-open');
    nav.classList.remove('is-open');
    body.style.overflow = '';
    navToggle.setAttribute('aria-label', '메뉴 열기');
  }

  function toggleNav() {
    if (nav.classList.contains('is-open')) {
      closeNav();
    } else {
      openNav();
    }
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', toggleNav);
  }

  // 링크 클릭 시 (스크롤 후) 모바일 메뉴 닫기
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        if (nav.classList.contains('is-open')) {
          closeNav();
        }
      }
    });
  });

  // ESC 키로 메뉴 닫기
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) {
      closeNav();
    }
  });

  // ========================================
  // Contact 폼 유효성 검사 및 제출
  // ========================================
  var form = document.getElementById('contactForm');
  var successEl = document.getElementById('contactSuccess');
  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var messageInput = document.getElementById('message');
  var nameError = document.getElementById('nameError');
  var emailError = document.getElementById('emailError');
  var messageError = document.getElementById('messageError');

  function showError(el, message) {
    if (!el) return;
    el.textContent = message;
    el.style.display = 'block';
  }

  function clearError(el) {
    if (!el) return;
    el.textContent = '';
    el.style.display = 'none';
  }

  function setInputError(input, hasError) {
    if (!input) return;
    if (hasError) {
      input.classList.add('error');
    } else {
      input.classList.remove('error');
    }
  }

  function validateEmail(value) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(value);
  }

  function validateForm() {
    var isValid = true;
    var name = nameInput ? nameInput.value.trim() : '';
    var email = emailInput ? emailInput.value.trim() : '';
    var message = messageInput ? messageInput.value.trim() : '';

    clearError(nameError);
    clearError(emailError);
    clearError(messageError);
    setInputError(nameInput, false);
    setInputError(emailInput, false);
    setInputError(messageInput, false);

    if (!name) {
      showError(nameError, '이름을 입력해 주세요.');
      setInputError(nameInput, true);
      isValid = false;
    }

    if (!email) {
      showError(emailError, '이메일을 입력해 주세요.');
      setInputError(emailInput, true);
      isValid = false;
    } else if (!validateEmail(email)) {
      showError(emailError, '올바른 이메일 형식이 아닙니다.');
      setInputError(emailInput, true);
      isValid = false;
    }

    if (!message) {
      showError(messageError, '메시지를 입력해 주세요.');
      setInputError(messageInput, true);
      isValid = false;
    }

    return isValid;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      successEl.classList.remove('is-visible');

      if (!validateForm()) {
        return;
      }

      // 실제 전송 로직은 백엔드 연동 시 구현
      // 여기서는 성공 UI만 표시
      if (successEl) {
        successEl.setAttribute('aria-hidden', 'false');
        successEl.classList.add('is-visible');
        form.reset();
        setInputError(nameInput, false);
        setInputError(emailInput, false);
        setInputError(messageInput, false);
      }
    });
  }

  // 입력 시 에러 제거
  [nameInput, emailInput, messageInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener('input', function () {
      clearError(document.getElementById(input.id + 'Error'));
      setInputError(input, false);
    });
  });
})();
