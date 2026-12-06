jQuery(document).ready(function($) {

    $('.level-bar-inner').css('width', '0');

    $(window).on('load', function() {

        $('.level-bar-inner').each(function() {

            var itemWidth = $(this).data('level');

            if ($(this).is(':visible')) {
                $(this).animate({
                    width: itemWidth
                }, 800);
            } else {
                $(this).css('width', itemWidth);
            }

        });

    });

    function applyLang(nextLang, updateHistory, targetHref) {
        if (nextLang !== 'en' && nextLang !== 'ja') {
            return;
        }

        var root = document.documentElement;
        root.setAttribute('data-lang', nextLang);
        root.lang = nextLang;

        var nextTitle = root.getAttribute('data-title-' + nextLang);
        if (nextTitle) {
            document.title = nextTitle;
        }

        $('.lang-switch-link').each(function() {
            var $link = $(this);
            $link.toggleClass('active', $link.data('switch-lang') === nextLang);
        });

        $('.level-bar-inner').each(function() {
            $(this).stop(true).css('width', $(this).data('level'));
        });

        if (updateHistory && targetHref && window.history && window.history.pushState) {
            window.history.pushState({ lang: nextLang }, '', targetHref);
        }
    }

    $('.lang-switch-link').on('click', function(e) {
        e.preventDefault();
        var $link = $(this);
        var nextLang = $link.data('switch-lang');
        var currentLang = document.documentElement.getAttribute('data-lang') || 'en';
        if (nextLang && nextLang !== currentLang) {
            applyLang(nextLang, true, $link.attr('href'));
        }
    });

    window.addEventListener('popstate', function(e) {
        var stateLang = e.state && e.state.lang;
        if (!stateLang) {
            stateLang = window.location.pathname.indexOf('/ja') === 0 ? 'ja' : 'en';
        }
        applyLang(stateLang, false);
    });

});
