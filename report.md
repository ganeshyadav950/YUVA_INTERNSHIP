# Week 3 Internship Report
## Integrating JavaScript for Interactive User Experience

### 1. Objective
The objective of this task was to improve a static webpage by adding interactive features using plain JavaScript. The task focused on DOM manipulation, event handling, form validation, and integration of HTML, CSS, and JavaScript.

### 2. Project Overview
The project is an interactive version of the Creative Studio digital agency website developed in the earlier responsive web design task. The website includes Home, About, Services, Projects, Contact, and Footer sections.

### 3. Technologies Used
- HTML5: webpage structure and form elements.
- CSS3: layout, responsive design, themes, and visual feedback.
- JavaScript (Vanilla JS): DOM selection, event listeners, class manipulation, validation, and scroll interaction.
- Visual Studio Code and a browser: development and testing.

### 4. Interactive Features Implemented
1. **Mobile navigation:** The menu button toggles the navigation menu on smaller screens. The `classList.toggle()` method changes the menu state.
2. **Dark/light theme:** A button adds or removes the `dark-theme` class on the body. CSS custom properties update the page colours.
3. **Project filtering:** Buttons use `data-filter` attributes to show projects from the selected category. Non-matching cards are hidden.
4. **Contact form validation:** JavaScript checks the name, email format, and message length. Error messages are displayed beside the relevant fields. A successful demo submission displays a confirmation message.
5. **Back-to-top button:** A scroll event controls the visibility of the button. Clicking it smoothly scrolls the page to the top.
6. **Dynamic footer year:** JavaScript inserts the current year automatically.

### 5. Code Structure
- `index.html` contains semantic page sections and elements with IDs/classes used by JavaScript.
- `style.css` controls the visual design, responsive breakpoints, dark theme, hidden states, and feedback messages.
- `script.js` contains the event listeners and DOM updates. It is loaded with `defer` so the HTML is parsed before the script runs.

### 6. Implementation Choices
Plain JavaScript was used without a framework or external library, as required by the task. Event listeners keep the interaction logic separate from HTML. Reusable CSS classes such as `open`, `active`, `visible`, and `dark-theme` allow JavaScript to update the interface without directly changing many style properties.

### 7. Challenges and Solutions
- **Menu behaviour on mobile:** The menu needed to open and close without disturbing the desktop layout. A CSS class controlled its visibility, and JavaScript toggled that class.
- **Form validation:** Empty or incorrectly formatted values needed clear feedback. Individual error elements were added for each field and checked before showing success.
- **Project filtering:** The selected category needed to match each card. `data-category` attributes were used to make the filtering logic simple.
- **Theme consistency:** Colours needed to change across the entire page. CSS variables were grouped in the root and overridden by the dark-theme class.

### 8. Testing
Test the following manually in a browser:
- Open and close the mobile menu at a narrow viewport.
- Switch between light and dark themes.
- Select All, Web, Design, and Marketing filters.
- Submit the form empty, with an invalid email, and with valid sample details.
- Scroll down to reveal the back-to-top button and click it.
- Check the layout at desktop, tablet, and mobile widths.

### 9. Limitations
This is a frontend demonstration. The contact form validates the input in the browser but does not send or store messages because no backend service is connected. Project cards and content are sample data. Images are loaded from Unsplash and require an internet connection.

### 10. Learning Outcomes
This task provided practical experience with `querySelector`, `getElementById`, `addEventListener`, `classList`, `dataset`, `textContent`, form events, regular expressions, and the browser scroll event. It also demonstrated how JavaScript can improve usability while keeping HTML, CSS, and JavaScript responsibilities separate.

### 11. Conclusion
The static Creative Studio website was enhanced with useful interactive features using vanilla JavaScript. The project demonstrates DOM manipulation, event handling, client-side validation, and responsive interface integration. It meets the main objectives of Week 3.
