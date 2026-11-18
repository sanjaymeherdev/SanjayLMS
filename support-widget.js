/**
 * Floating support button.
 * Self-contained: injects its own CSS and markup, so it works on any page
 * (including pages that don't load lms.css). Include with:
 *   <script src="/support-widget.js" defer></script>
 */
(function () {
    'use strict';

    if (window.__supportWidgetLoaded) return;
    window.__supportWidgetLoaded = true;

    // ---- Edit contact details here ----
    var WHATSAPP_NUMBER = '917504704502';          // digits only, with country code
    var WHATSAPP_LABEL = '+91 75047 04502';
    var INSTAGRAM_HANDLE = 'freelance.sanjay';
    // -----------------------------------

    var whatsappUrl = 'https://wa.me/' + WHATSAPP_NUMBER +
        '?text=' + encodeURIComponent('Hi, I need help with SanjayLMS.');
    var instagramUrl = 'https://instagram.com/' + INSTAGRAM_HANDLE;

    var css = [
        '.sw-root{position:fixed;right:20px;bottom:20px;z-index:9999;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen,Ubuntu,Cantarell,sans-serif;}',
        '.sw-root *{box-sizing:border-box;}',
        '.sw-fab{width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;background:#ff6b35;color:#fff;box-shadow:0 6px 20px rgba(0,0,0,.4);transition:transform .2s ease,background .2s ease;}',
        '.sw-fab:hover{background:#e55a2b;transform:scale(1.07);}',
        '.sw-fab:focus-visible{outline:3px solid #00d9ff;outline-offset:3px;}',
        '.sw-fab svg{width:26px;height:26px;fill:currentColor;}',
        '.sw-fab .sw-icon-close{display:none;}',
        '.sw-root.sw-open .sw-fab .sw-icon-chat{display:none;}',
        '.sw-root.sw-open .sw-fab .sw-icon-close{display:block;}',
        '.sw-panel{position:absolute;right:0;bottom:70px;width:280px;max-width:calc(100vw - 40px);background:#2d2d2d;color:#fff;border:1px solid rgba(255,255,255,.1);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.5);padding:16px;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .2s ease,transform .2s ease,visibility .2s;}',
        '.sw-root.sw-open .sw-panel{opacity:1;visibility:visible;transform:translateY(0);}',
        '.sw-title{font-size:15px;font-weight:700;margin:0 0 4px;line-height:1.3;}',
        '.sw-sub{font-size:13px;color:#ccc;margin:0 0 12px;line-height:1.4;}',
        '.sw-link{display:flex;align-items:center;gap:12px;padding:10px 12px;margin-top:8px;border-radius:10px;background:rgba(255,255,255,.06);color:#fff;text-decoration:none;transition:background .2s ease;}',
        '.sw-link:hover{background:rgba(255,255,255,.12);}',
        '.sw-link:focus-visible{outline:2px solid #00d9ff;outline-offset:2px;}',
        '.sw-badge{flex:0 0 auto;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;}',
        '.sw-badge svg{width:20px;height:20px;fill:currentColor;}',
        '.sw-wa .sw-badge{background:#25d366;}',
        '.sw-ig .sw-badge{background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);}',
        '.sw-text{display:flex;flex-direction:column;min-width:0;}',
        '.sw-label{font-size:12px;color:#ccc;line-height:1.2;}',
        '.sw-value{font-size:14px;font-weight:600;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
        '@media (max-width:480px){.sw-root{right:14px;bottom:14px;}}',
        '@media (prefers-reduced-motion:reduce){.sw-fab,.sw-panel,.sw-link{transition:none;}}'
    ].join('\n');

    var chatIcon = '<svg class="sw-icon-chat" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.03 2 11c0 2.4 1.05 4.58 2.75 6.2-.15 1.4-.7 2.8-1.6 3.9a.5.5 0 0 0 .5.8c2.1-.3 3.8-1.1 4.9-1.8 1.05.3 2.2.4 3.45.4 5.52 0 10-4.03 10-9S17.52 2 12 2zm-4 10.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm4 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm4 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>';
    var closeIcon = '<svg class="sw-icon-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z"/></svg>';
    var waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.22-.36a9.44 9.44 0 0 1-1.45-5.04c0-5.22 4.25-9.47 9.47-9.47 2.53 0 4.9.99 6.69 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.46 9.46zM20.1 3.9A11.4 11.4 0 0 0 12.04.5C5.74.5.62 5.62.62 11.92c0 2.01.53 3.98 1.53 5.71L.5 23.5l6.04-1.58a11.4 11.4 0 0 0 5.5 1.4h.01c6.3 0 11.42-5.12 11.42-11.42 0-3.05-1.19-5.92-3.35-8.08z"/></svg>';
    var igIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.38A4.62 4.62 0 1 0 16.62 12 4.62 4.62 0 0 0 12 7.38zm0 7.62A3 3 0 1 1 15 12a3 3 0 0 1-3 3zm5.88-7.8a1.08 1.08 0 1 1-1.08-1.08 1.08 1.08 0 0 1 1.08 1.08zM21.94 8c-.07-1.45-.4-2.73-1.46-3.79S18.16 2.76 16.7 2.69C15.2 2.6 8.8 2.6 7.3 2.69c-1.45.07-2.73.4-3.79 1.46S2.76 5.84 2.69 7.3C2.6 8.8 2.6 15.2 2.69 16.7c.07 1.45.4 2.73 1.46 3.79s2.33 1.39 3.79 1.46c1.5.09 7.9.09 9.4 0 1.45-.07 2.73-.4 3.79-1.46s1.39-2.33 1.46-3.79c.09-1.5.09-7.9.01-9.4zM20.1 18.5a3.1 3.1 0 0 1-1.74 1.74c-1.2.48-4.05.37-5.36.37s-4.17.11-5.36-.37a3.1 3.1 0 0 1-1.74-1.74c-.48-1.2-.37-4.05-.37-5.36s-.11-4.17.37-5.36A3.1 3.1 0 0 1 7.64 6c1.2-.48 4.05-.37 5.36-.37s4.17-.11 5.36.37a3.1 3.1 0 0 1 1.74 1.74c.48 1.2.37 4.05.37 5.36s.11 4.17-.37 5.4z"/></svg>';

    function init() {
        var style = document.createElement('style');
        style.id = 'support-widget-styles';
        style.textContent = css;
        document.head.appendChild(style);

        var root = document.createElement('div');
        root.className = 'sw-root';
        root.innerHTML =
            '<div class="sw-panel" id="sw-panel" role="dialog" aria-label="Support contact details">' +
                '<p class="sw-title">Need help?</p>' +
                '<p class="sw-sub">If you need any help, please contact us:</p>' +
                '<a class="sw-link sw-wa" href="' + whatsappUrl + '" target="_blank" rel="noopener noreferrer">' +
                    '<span class="sw-badge">' + waIcon + '</span>' +
                    '<span class="sw-text"><span class="sw-label">WhatsApp</span><span class="sw-value">' + WHATSAPP_LABEL + '</span></span>' +
                '</a>' +
                '<a class="sw-link sw-ig" href="' + instagramUrl + '" target="_blank" rel="noopener noreferrer">' +
                    '<span class="sw-badge">' + igIcon + '</span>' +
                    '<span class="sw-text"><span class="sw-label">Instagram</span><span class="sw-value">@' + INSTAGRAM_HANDLE + '</span></span>' +
                '</a>' +
            '</div>' +
            '<button type="button" class="sw-fab" aria-label="Contact support" aria-expanded="false" aria-controls="sw-panel">' +
                chatIcon + closeIcon +
            '</button>';
        document.body.appendChild(root);

        var fab = root.querySelector('.sw-fab');

        function setOpen(open) {
            root.classList.toggle('sw-open', open);
            fab.setAttribute('aria-expanded', open ? 'true' : 'false');
            fab.setAttribute('aria-label', open ? 'Close support' : 'Contact support');
        }

        fab.addEventListener('click', function () {
            setOpen(!root.classList.contains('sw-open'));
        });

        document.addEventListener('click', function (e) {
            if (root.classList.contains('sw-open') && !root.contains(e.target)) setOpen(false);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && root.classList.contains('sw-open')) {
                setOpen(false);
                fab.focus();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
