$(document).ready(function () {

    // 1. Karşılaştır Modalı
    $('#karsilastirBtn').on('click', function () {
        var modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('karsilastirModal'));
        modal.show();
    });

    // 2. Ortadaki Sürüklenebilir Bölme Çubuğu (Resizer)
    var isResizing = false;

    $('#resizer').on('mousedown', function (e) {
        isResizing = true;
        $(this).addClass('dragging');
        $('body').css('cursor', 'col-resize');
        e.preventDefault();
    });

    $(document).on('mousemove', function (e) {
        if (!isResizing) return;

        var wrapperOffset = $('#splitWrapper').offset().left;
        var wrapperWidth = $('#splitWrapper').outerWidth();
        var pointerX = e.pageX - wrapperOffset;

        // Yüzde olarak %20 ile %80 arasında sınırla
        var leftPercent = (pointerX / wrapperWidth) * 100;
        if (leftPercent < 20) leftPercent = 20;
        if (leftPercent > 80) leftPercent = 80;

        $('#leftPane').css('width', leftPercent + '%');
        $('#muratPanel').css('width', (100 - leftPercent) + '%');
    });

    $(document).on('mouseup', function () {
        if (isResizing) {
            isResizing = false;
            $('#resizer').removeClass('dragging');
            $('body').css('cursor', '');
        }
    });

    // Çift tıklayınca %50 - %50 ortala
    $('#resizer').on('dblclick', function () {
        $('#leftPane').css('width', '50%');
        $('#muratPanel').css('width', '50%');
    });

    // 3. Altair 8800: 8-bit LED ve anahtar güncelleme
    function guncelleAltair() {
        var binary = "";
        var decimal = 0;

        for (var i = 7; i >= 0; i--) {
            var aktif = $('.led[data-bit="' + i + '"]').hasClass('on');
            binary += aktif ? "1" : "0";
            if (aktif) {
                decimal += Math.pow(2, i);
            }
        }

        var hex = decimal.toString(16).toUpperCase().padStart(2, '0');
        $('#altairBinary').text(binary);
        $('#altairDecimal').text(decimal);
        $('#altairHex').text('0x' + hex);
    }

    $('.switch-btn').on('click', function () {
        var bit = $(this).attr('data-bit');
        var led = $('.led[data-bit="' + bit + '"]');
        led.toggleClass('on');
        $(this).text(led.hasClass('on') ? '1' : '0');
        $(this).toggleClass('btn-outline-light btn-warning');
        guncelleAltair();
    });

    $('#altairSifirla').on('click', function () {
        $('.led').removeClass('on');
        $('.switch-btn').text('0').removeClass('btn-warning').addClass('btn-outline-light');
        guncelleAltair();
    });

    // 4. Murat 131: Dönemin klasik renkleri seçici (tam arka plan)
    $('.color-dot').on('click', function () {
        $('.color-dot').removeClass('active');
        $(this).addClass('active');

        var yeniBg = $(this).attr('data-bg');
        var yeniYazi = $(this).attr('data-yazi');
        var renkAdi = $(this).attr('data-ad');

        $('#muratPanel').css({
            'background-color': yeniBg,
            'color': yeniYazi
        });

        if (yeniYazi === '#ffffff') {
            $('#muratPanel .murat-title').css('color', '#ffffff');
            $('#muratPanel > div > p.text-muted').removeClass('text-muted').addClass('text-light');
            $('#muratPanel .border-top').removeClass('text-muted border-dark').addClass('text-light border-light');
        } else {
            $('#muratPanel .murat-title').css('color', '#b84400');
            $('#muratPanel > div > p.text-light').removeClass('text-light').addClass('text-muted');
            $('#muratPanel .border-top').removeClass('text-light border-light').addClass('text-muted border-dark');
        }

        $('#seciliRenk').text(renkAdi);
    });

});