# Eugene Welan | Portfolio Website

A beginner-friendly personal portfolio website built with plain **HTML, CSS and JavaScript**. It introduces me, my skills and my school projects, and includes a separate fan page for *The Legend of Zelda: Tears of the Kingdom*. This is also a very good example of how the repository should not look like.

**Live site:** https://your-project-name.vercel.app

## Pages

| Page | File | What it contains |
| --- | --- | --- |
| Home | `index.html` | Welcome message, short intro, profile picture, social links |
| About Me | `about.html` | Personal and educational background, hobbies, goals |
| Skills | `skills.html` | Skill lists, progress bars with percentages, skills table |
| Projects | `projects.html` | Gallery of school projects with captions |
| Contact | `contact.html` | Contact form and contact links |
| Zelda Fan Page | `Basic_Semantic_Tags.html` | Fan page built with semantic HTML, linked from the Projects page |

## Features

- Multi-page layout with a shared navigation bar that highlights the current page
- Dark mode toggle (moon/sun button at the bottom right) that is remembered across pages
- Skill progress bars that display their percentage automatically
- Click a project photo to view it larger (press Esc or click outside to close)
- Contact form with simple validation and a "Thank you for contacting me!" alert
- Responsive design that adapts to phones, tablets and desktops
- Zelda fan page with a sidebar, image gallery, audio player, embedded trailer and its own color theme

## Built With

- **HTML5**: semantic tags (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), headings, paragraphs, lists, tables, forms, images, links, `div`
- **CSS3**: external stylesheets, CSS variables, flexbox, grid, hover effects, media queries
- **JavaScript**: dark mode, form validation, alerts, image viewer
- **Poppins** and **Pacifico** fonts from Google Fonts
- Hosted on **Vercel**

## Project Structure

```
.
├── index.html
├── about.html
├── skills.html
├── projects.html
├── contact.html
├── style.css              # styles for the portfolio
├── script.js              # scripts for the portfolio
├── Basic_Semantic_Tags.html   # Zelda fan page
├── zelda-style.css        # styles for the Zelda page
├── zelda-script.js        # image viewer for the Zelda page
├── images/                # profile picture and project screenshots
└── (Zelda screenshots and audio used by the fan page)
```

## Run Locally

1. Download or clone this repository.
2. Open `index.html` in any web browser.

No installation or build step is needed.

Note: the YouTube trailer on the Zelda page may show an error when the file is opened directly from your computer. It works once the site is hosted online.

## Deployment

The site is a static website, so it can be deployed on Vercel with no build settings:

1. Push this repository to GitHub.
2. Import it on [vercel.com](https://vercel.com) with the **Other** framework preset.
3. Click **Deploy**.

## Author

**Eugene Welan**
BSIT 3-1, Polytechnic University of the Philippines
[LinkedIn](https://www.linkedin.com/in/eugene-welan-872569344) | [Email](mailto:welaneugene@gmail.com)

## Credits

*The Legend of Zelda: Tears of the Kingdom* is a property of Nintendo. The Zelda page is a student fan project made for learning, and all game names, music and trailers belong to their respective owners.

&copy; 2026 Eugene Welan. All rights reserved.
