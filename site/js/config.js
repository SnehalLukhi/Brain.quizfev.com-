// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23371784599',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'quizfev.com_reward',
        interstitial: 'quizfev.com_inter',
        anchor: 'quizfev.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'quizfev.com_d1',
        bfg_quiz_home: 'quizfev.com_d2',
        bfg_quiz_start: 'quizfev.com_d2',
        bfg_result: 'quizfev.com_d3',
        bfg_content: 'quizfev.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
