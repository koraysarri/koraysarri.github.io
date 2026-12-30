   $(function () {
    const THEME_KEY = 'silikon-arsiv-theme';
    const $html = $('html');
    const $themeBtn = $('#themeToggle');
    const $themeLabel = $themeBtn.find('.theme-label');
  
    function applyTheme(theme) {
      const validTheme = theme === 'light' ? 'light' : 'dark';
      $html.attr('data-theme', validTheme);
      $themeBtn.attr('aria-pressed', validTheme === 'light' ? 'true' : 'false');
      $themeLabel.text(validTheme === 'light' ? 'Açık' : 'Koyu');
  
      try {
        localStorage.setItem(THEME_KEY, validTheme);
      } catch (e) {
      }
    }
  
    const initialTheme = $html.attr('data-theme') || 'dark';
    applyTheme(initialTheme);
  
    $themeBtn.on('click', function () {
      const current = $html.attr('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  
    $('.device-img').each(function () {
      const $img = $(this);
      const $frame = $img.closest('.card-media-frame');
  
      $img.on('error', function () {
        $frame.addClass('is-fallback');
      });
  
      if (this.complete && this.naturalWidth === 0) {
        $frame.addClass('is-fallback');
      }
    });
  
    const $grid = $('#archiveGrid');
    const $cards = $('.device-card');
    const $filterBtns = $('.filter-btn');
    const $activeCount = $('#activeCount');
  
    function updateGridFilter(filter) {
      const isAll = filter === 'all';
      const $toShow = isAll
        ? $cards
        : $cards.filter('[data-category="' + filter + '"]');
      const $toHide = $cards.not($toShow);
  
      $toHide.stop(true, true).fadeOut(180);
  
      setTimeout(function () {
        $grid
          .toggleClass('is-filtered', !isAll)
          .attr('data-visible-count', $toShow.length);
  
        $toShow.each(function (index) {
          const $card = $(this);
          $card.removeClass('is-entering');
          $card.stop(true, true).fadeIn(220);
  
          void this.offsetWidth;
          $card
            .css('animation-delay', (index * 45) + 'ms')
            .addClass('is-entering');
        });
  
        $activeCount.text($toShow.length);
      }, 150);
    }
  
    $filterBtns.on('click', function () {
      const $btn = $(this);
      const selectedFilter = $btn.data('filter');
  
      if ($btn.hasClass('active')) return;
  
      $filterBtns
        .removeClass('active')
        .attr('aria-selected', 'false');
  
      $btn
        .addClass('active')
        .attr('aria-selected', 'true');
  
      updateGridFilter(selectedFilter);
    });
  
    $cards.each(function (index) {
      $(this)
        .css('animation-delay', (index * 55) + 'ms')
        .addClass('is-entering');
    });
  
    $('.js-smooth-scroll').on('click', function (e) {
      const targetId = $(this).attr('href');
      if (targetId && targetId.startsWith('#') && $(targetId).length) {
        e.preventDefault();
        const offsetTop = $(targetId).offset().top - 86;
        $('html, body').animate({ scrollTop: offsetTop }, 480);
      }
    });
  });