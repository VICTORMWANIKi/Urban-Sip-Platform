// Time Zone Clock Application
const DEFAULT_TIMEZONES = [
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo',
    'Australia/Sydney'
];

const STORAGE_KEY = 'selectedTimezones';

class TimeZoneClock {
    constructor() {
        this.timezones = this.loadTimezones();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderClocks();
        this.startClock();
    }

    setupEventListeners() {
        const addBtn = document.getElementById('add-timezone-btn');
        const selector = document.getElementById('timezone-selector');
        const confirmBtn = document.getElementById('confirm-timezone-btn');
        const cancelBtn = document.getElementById('cancel-timezone-btn');
        const select = document.getElementById('timezone-select');

        addBtn.addEventListener('click', () => {
            selector.style.display = selector.style.display === 'none' ? 'flex' : 'none';
        });

        confirmBtn.addEventListener('click', () => {
            const timezone = select.value;
            if (timezone && !this.timezones.includes(timezone)) {
                this.timezones.push(timezone);
                this.saveTimezones();
                this.renderClocks();
                select.value = '';
                selector.style.display = 'none';
            }
        });

        cancelBtn.addEventListener('click', () => {
            selector.style.display = 'none';
            select.value = '';
        });

        select.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                confirmBtn.click();
            }
        });
    }

    loadTimezones() {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : DEFAULT_TIMEZONES;
    }

    saveTimezones() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.timezones));
    }

    renderClocks() {
        const grid = document.getElementById('clocks-grid');
        grid.innerHTML = '';

        this.timezones.forEach((timezone, index) => {
            const card = this.createClockCard(timezone, index);
            grid.appendChild(card);
        });
    }

    createClockCard(timezone, index) {
        const card = document.createElement('div');
        card.className = 'clock-card new';
        card.dataset.timezone = timezone;
        card.dataset.index = index;

        card.addEventListener('click', () => this.removeClock(index));

        const parts = timezone.split('/');
        const region = parts[0];
        const city = parts[1] ? parts[1].replace(/_/g, ' ') : timezone;

        card.innerHTML = `
            <div class="clock-timezone">${region}</div>
            <div class="clock-timezone-full">${city}</div>
            <div class="digital-display" data-timezone="${timezone}">--:--:--</div>
            <div class="clock-period" data-period="${timezone}">--</div>
            <div class="clock-date" data-date="${timezone}">-</div>
            <div class="clock-offset" data-offset="${timezone}">UTC: --</div>
            <div class="remove-hint">Click to remove</div>
        `;

        // Remove animation class after animation completes
        setTimeout(() => card.classList.remove('new'), 400);

        return card;
    }

    removeClock(index) {
        const card = document.querySelector(`[data-index="${index}"]`);
        card.classList.add('removing');

        setTimeout(() => {
            this.timezones.splice(index, 1);
            this.saveTimezones();
            this.renderClocks();
        }, 400);
    }

    getTimeInTimezone(timezone) {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

        return formatter.format(now);
    }

    getDateInTimezone(timezone) {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        return formatter.format(now);
    }

    getPeriod(timezone) {
        const now = new Date();
        const timeString = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            hour12: false
        }).format(now);

        const hour = parseInt(timeString);
        return hour >= 12 ? 'PM' : 'AM';
    }

    getUTCOffset(timezone) {
        // Create a date in the given timezone and calculate offset
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        const parts = new Intl.DateTimeFormatParts('en-US', {
            timeZone: timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        }).formatToParts(new Date());

        // Get current UTC time
        const now = new Date();
        const utcHours = now.getUTCHours();

        // Get time in timezone
        const tzFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            hour12: false
        });
        const tzHours = parseInt(tzFormatter.format(now));

        // Calculate offset
        let offset = tzHours - utcHours;
        if (offset > 12) offset -= 24;
        if (offset < -12) offset += 24;

        const sign = offset >= 0 ? '+' : '';
        return `UTC${sign}${offset}`;
    }

    updateClocks() {
        this.timezones.forEach((timezone) => {
            const timeDisplay = document.querySelector(`[data-timezone="${timezone}"].digital-display`);
            const periodDisplay = document.querySelector(`[data-period="${timezone}"]`);
            const dateDisplay = document.querySelector(`[data-date="${timezone}"]`);
            const offsetDisplay = document.querySelector(`[data-offset="${timezone}"]`);

            if (timeDisplay) {
                // Format time with 24-hour and 12-hour display
                const now = new Date();
                const time24 = new Intl.DateTimeFormat('en-US', {
                    timeZone: timezone,
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false
                }).format(now);

                timeDisplay.textContent = time24;
            }

            if (periodDisplay) {
                periodDisplay.textContent = this.getPeriod(timezone);
            }

            if (dateDisplay) {
                dateDisplay.textContent = this.getDateInTimezone(timezone);
            }

            if (offsetDisplay) {
                offsetDisplay.textContent = `UTC: ${this.getUTCOffset(timezone)}`;
            }
        });
    }

    startClock() {
        this.updateClocks(); // Initial update
        setInterval(() => this.updateClocks(), 1000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TimeZoneClock();
});