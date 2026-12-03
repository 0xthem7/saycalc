(function () {
    var w = window.workday || {};

    window.__wdtest_riva = {
        origin: location.origin,
        user: (w.user && w.user.name) || null,
        sstLength: ((w.session && w.session.sessionSecureToken) || '').length
    };

    fetch('/wday/sirg/protectedapi/common/v1/gms/workers/me', {
        headers: {
            'Session-Secure-Token': w.session.sessionSecureToken,
            'Accept': 'application/json'
        }
    })
        .then(function (r) {
            return r.json();
        })
        .then(function (j) {
            window.__wdtest_riva.apiAsVictim =
                j.descriptor + ' / ' + (j.primaryWorkEmail || '');
        });

    alert('WDTEST rivaJSLocation script running on ' + document.domain);
})();
