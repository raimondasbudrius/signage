(function () {
    'use strict';

    // Single source of truth for the player (index.html) and admin (admin.html).
    const settings = {
        tvarkarastis_url: 'https://raimondasbudrius.github.io/tvarkarastis/',
        google_slides_id: '2PACX-1vQJp88eC9zQQGG_6XGfhvz5g5h9BwKuzdRAOi5ntp93DAdeICS-F3DLB9O0zjZSOgqr6rg3SmBn6zN9',
        facebook_page_id: 'Mokykla.Moletai',
        facebook_access_token: '',
        facebook_post_limit: '5',
        school_name: 'Molėtų progimnazija',
        transition_seconds: '5'
    };

    const schedule = [
        { id: 1, name: 'Tvarkaraštis', source_type: 'tvarkarastis', start_time: '07:00', end_time: '17:00', duration_seconds: 60, days: '1,2,3,4,5', enabled: 1, sort_order: 1 },
        { id: 2, name: 'Google skaidrės', source_type: 'slides', start_time: '07:00', end_time: '17:00', duration_seconds: 60, days: '1,2,3,4,5', enabled: 1, sort_order: 2 },
        { id: 3, name: 'Facebook naujienos', source_type: 'facebook', start_time: '07:00', end_time: '17:00', duration_seconds: 60, days: '1,2,3,4,5', enabled: 1, sort_order: 3 }
    ];

    window.SIGNAGE_DEFAULTS = {
        settings: settings,
        schedule: schedule,
        cloneSettings: function () {
            return Object.assign({}, settings);
        },
        cloneSchedule: function () {
            return schedule.map(function (entry) {
                return Object.assign({}, entry);
            });
        }
    };
})();
