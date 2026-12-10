import { initNavigation, setFooterDates } from './shared.js';

initNavigation();
setFooterDates();

const timestampInput = document.getElementById('timestamp');
if (timestampInput) {
    timestampInput.value = new Date().toLocaleString();
}