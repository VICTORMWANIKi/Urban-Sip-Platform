# Digital Clock - Multiple Time Zones

A beautiful, interactive web application that displays current time across different time zones around the world.

## Features

### 🌍 Time Zone Display
- View current time in 30+ different time zones
- Real-time updates every second
- 24-hour format display with AM/PM indicator
- Current date for each timezone
- UTC offset calculation

### ➕ Add/Remove Time Zones
- Click "+ Add Time Zone" to add new clocks
- Select from a comprehensive list of global time zones
- Click any clock card to remove it
- Selected time zones are saved locally in browser

### 🎨 Modern UI
- Dark theme with gradient backgrounds
- Smooth animations and transitions
- Responsive design (desktop, tablet, mobile)
- Hover effects and visual feedback
- Professional typography and spacing

## Supported Time Zones

### North America
- New York (EST/EDT)
- Chicago (CST/CDT)
- Denver (MST/MDT)
- Los Angeles (PST/PDT)
- Anchorage (AKST/AKDT)
- Honolulu (HST)

### Europe
- London (GMT/BST)
- Paris (CET/CEST)
- Berlin (CET/CEST)
- Madrid (CET/CEST)
- Rome (CET/CEST)
- Moscow (MSK)

### Africa
- Cairo (EET)
- Johannesburg (SAST)
- Lagos (WAT)
- Nairobi (EAT)

### Asia
- Dubai (GST)
- India (IST)
- Bangkok (ICT)
- Singapore (SGT)
- Hong Kong (HKT)
- Shanghai (CST)
- Tokyo (JST)
- Seoul (KST)

### Oceania
- Sydney (AEDT/AEST)
- Melbourne (AEDT/AEST)
- Brisbane (AEST)
- Auckland (NZDT/NZST)
- Fiji (FJT)

## How to Use

1. **Open the Application**
   - Open `clock.html` in a modern web browser
   - Default clocks for 4 major time zones will be displayed

2. **Add a New Time Zone**
   - Click the "+ Add Time Zone" button
   - Select a time zone from the dropdown
   - Click "Add" to confirm

3. **Remove a Time Zone**
   - Click on any clock card to remove it
   - The app will show "Click to remove" hint on hover

4. **Local Storage**
   - Your selected time zones are automatically saved
   - Refresh the page to see your saved selection

## Technical Details

### Files
- `clock.html` - Main HTML file
- `clock-styles.css` - Styling and animations
- `clock-app.js` - Application logic

### Technologies Used
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- JavaScript (ES6+)
- Intl API for timezone handling
- LocalStorage for persistence

### Browser Compatibility
- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Key JavaScript Concepts

### Time Zone Handling
The app uses the `Intl.DateTimeFormat` API with the `timeZone` option to get accurate time in different zones:

```javascript
const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
});
const timeInNY = formatter.format(new Date());
```

### Local Storage
Selected time zones are saved to browser localStorage:

```javascript
localStorage.setItem('selectedTimezones', JSON.stringify(timezones));
const saved = localStorage.getItem('selectedTimezones');
```

### Real-time Updates
Clocks update every second using `setInterval`:

```javascript
setInterval(() => this.updateClocks(), 1000);
```

## Responsive Design

- **Desktop** (1200px+): 4-column grid layout
- **Tablet** (768px - 1199px): 2-3 column grid layout
- **Mobile** (< 768px): Single column layout

## Color Scheme

| Color | Usage | Hex Code |
|-------|-------|----------|
| Primary | Background | #1a1a2e |
| Secondary | Cards | #16213e |
| Accent | Borders | #0f3460 |
| Success | Time display | #00d4ff |
| Warning | UTC offset | #ffa502 |
| Danger | Remove hint | #ff4757 |
| Text | Primary text | #eaeaea |
| Muted | Secondary text | #b0b0b0 |

## Features Overview

### Clock Card Information
Each clock card displays:
1. **Region** - Continental region (e.g., "America")
2. **City** - City name (e.g., "New York")
3. **Digital Time** - Current time in 24-hour format
4. **AM/PM** - Period indicator
5. **Date** - Current date with weekday
6. **UTC Offset** - Time difference from UTC
7. **Remove Hint** - Shows on hover

### Animations
- **Slide In** - New clocks slide in from below
- **Slide Out** - Removed clocks slide out and scale down
- **Hover Effects** - Cards lift and glow on hover
- **Shine Effect** - Subtle light shine across cards

## Future Enhancements

- [ ] Search/filter time zones
- [ ] Analog clock display option
- [ ] World map with time zones
- [ ] Set alarms for specific time zones
- [ ] Compare time differences
- [ ] Export schedule as image
- [ ] Dark/Light theme toggle
- [ ] Keyboard shortcuts

## Installation & Setup

### Quick Start
1. Download or clone the files
2. Open `clock.html` in your browser
3. No build process or dependencies required

### Development
The application is a single-page app with no external dependencies. Modify the CSS and JavaScript files directly to customize.

## License

Free to use for personal and commercial projects.

## Support

For issues or feature requests, please provide:
- Browser and version
- Steps to reproduce the issue
- Expected vs actual behavior

---

**Enjoy tracking time across the globe!** ⏰🌍