(function () {
  /* 1. Header Services Dropdown */
  var dropdown = document.querySelector('[data-dropdown]');
  if (dropdown) {
    var btn = dropdown.querySelector('.nav-dd-btn');
    var setOpen = function (open) {
      dropdown.classList.toggle('open', open);
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    if (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!dropdown.classList.contains('open'));
      });
    }
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  /* 2. Package-aware Zalo Quick Modal */
  var pkgTriggers = document.querySelectorAll('[data-pkg]');
  if (!pkgTriggers.length) return;

  var backdrop = document.createElement('div');
  backdrop.className = 'pkg-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-labelledby', 'pkg-modal-title');
  backdrop.innerHTML =
    '<div class="pkg-modal">' +
      '<button type="button" class="pkg-modal-close" aria-label="Đóng">&times;</button>' +
      '<div class="pkg-modal-kicker">Tư vấn nhanh qua Zalo</div>' +
      '<h3 id="pkg-modal-title"></h3>' +
      '<div class="pkg-modal-price"></div>' +
      '<textarea class="pkg-modal-msg" aria-label="Nội dung nhắn Zalo"></textarea>' +
      '<p class="pkg-modal-hint">Bấm nút dưới đây để copy sẵn nội dung trên rồi dán gửi vào Zalo 0901 136 406.</p>' +
      '<div class="pkg-modal-actions">' +
        '<button type="button" class="btn btn-gold" data-copy-zalo>Copy nội dung &amp; Mở Zalo ↗</button>' +
        '<a class="btn btn-outline" href="tel:0901136406">☎ Hoặc gọi ngay 0901 136 406</a>' +
      '</div>' +
    '</div>';
  document.body.appendChild(backdrop);

  var titleEl = backdrop.querySelector('#pkg-modal-title');
  var priceEl = backdrop.querySelector('.pkg-modal-price');
  var msgEl = backdrop.querySelector('.pkg-modal-msg');
  var copyBtn = backdrop.querySelector('[data-copy-zalo]');
  var closeBtn = backdrop.querySelector('.pkg-modal-close');
  var defaultCopyLabel = 'Copy nội dung & Mở Zalo ↗';

  function closeModal() {
    backdrop.classList.remove('open');
    copyBtn.textContent = defaultCopyLabel;
  }

  function openModal(pkgName, pkgPrice) {
    titleEl.textContent = pkgName;
    priceEl.textContent = pkgPrice ? 'Mức giá: ' + pkgPrice : '';
    msgEl.value = 'Chào Techno Agency, mình cần tư vấn ' + pkgName + (pkgPrice ? ' (' + pkgPrice + ')' : '') + '.';
    copyBtn.textContent = defaultCopyLabel;
    backdrop.classList.add('open');
  }

  pkgTriggers.forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(el.getAttribute('data-pkg') || 'Dịch vụ Techno Agency', el.getAttribute('data-price') || '');
    });
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });

  copyBtn.addEventListener('click', function () {
    var text = msgEl.value.trim();
    var openZalo = function () {
      copyBtn.textContent = 'Đã copy nội dung — đang mở Zalo...';
      window.open('https://zalo.me/0901136406', '_blank', 'noopener');
      setTimeout(closeModal, 900);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(openZalo, function () {
        msgEl.select();
        try { document.execCommand('copy'); } catch (err) {}
        openZalo();
      });
    } else {
      msgEl.select();
      try { document.execCommand('copy'); } catch (err) {}
      openZalo();
    }
  });
})();
