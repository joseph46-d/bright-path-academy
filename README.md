# Bright Path Academy

## Project Description

Bright Path Academy is an educational tutoring website designed to provide students with access to tutoring and learning support. Visitors can explore available subjects, learn about tutors, make a booking request, and contact the academy.

**Live website:** https://brightpathacademyy.netlify.app/

## Website Pages

The website contains six pages:

1. **Home (`index.html`)** - Introduces Bright Path Academy and highlights its services.
2. **About (`about.html`)** - Provides information about the academy and its purpose.
3. **Subjects (`subjects.html`)** - Displays the subjects available for tutoring.
4. **Tutors (`tutors.html`)** - Introduces the tutors and their areas of expertise.
5. **Booking (`booking.html`)** - Allows visitors to complete a tutoring booking request form.
6. **Contact (`contact.html`)** - Provides contact information and a contact form.

## Technologies Used

- HTML5 for the website structure and semantic elements.
- CSS3 for styling and responsive layouts.
- JavaScript for form validation and interactive features.
- Bootstrap 5 for responsive navigation and layout components.
- Google Fonts for typography.
- Netlify for website hosting and CDN delivery.

## Folder Structure

```text
Bright Path Academy/
├── index.html
├── about.html
├── subjects.html
├── tutors.html
├── booking.html
├── contact.html
├── README.md
├── robots.txt
├── sitemap.xml
├── _headers
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── hero-student.webp
│   ├── tutor-maya.jpg
│   ├── tutor-arjun.webp
│   ├── tutor-daniel.jpg
│   ├── tutor-elena.webp
│   ├── about-student.jpg
│   └── favicon.png
```

## How to View the Website

### Online

Visit: https://brightpathacademyy.netlify.app/

### Locally

1. Download or extract the project folder.
2. Open the folder.
3. Open `index.html` in a web browser.
4. Use the navigation menu to visit the other pages.

An internet connection is required for external resources such as Bootstrap and Google Fonts.

## Deployment and CDN

The website is hosted on Netlify. Netlify provides hosting and delivers the deployed website through its content delivery network (CDN).

**Live website:** https://brightpathacademyy.netlify.app/

The `_headers` file is included in the website's published root directory to set caching instructions for different types of files.

The following Cache-Control rules are used:

| File type | Cache-Control |
|---|---|
| HTML pages | `public, max-age=0, must-revalidate` |
| CSS files | `public, max-age=86400` |
| JavaScript files | `public, max-age=86400` |
| Images | `public, max-age=86400` |

The HTML pages are revalidated when requested. CSS, JavaScript, and image files can be cached for one day.

The response headers were checked in the browser's Developer Tools under **Network → Headers** after deployment.

## Asset Versioning

Version numbers are added to the CSS and JavaScript file references in the HTML pages. For example:

```html
<link rel="stylesheet" href="css/style.css?v=1.0.0">
<script src="js/script.js?v=1.0.1" defer></script>
```

When an updated CSS or JavaScript file is uploaded, its version number can be changed. This helps the browser request the updated file instead of continuing to use an older cached copy.

## Interactive Features

The website includes:

- Responsive navigation.
- A reading progress indicator.
- A back-to-top button.
- Scroll reveal effects.
- Booking form validation.
- Contact form validation.
- Tutor selection based on the selected subject.
- Automatic copyright year.

## Performance and Optimization

The website uses several measures to support performance:

- The hero image is provided in WebP format to reduce its file size.
- Images below the initial visible area use lazy loading where appropriate.
- JavaScript files use deferred loading.
- CSS, JavaScript, and image files have Cache-Control rules.
- Asset versioning is used for CSS and JavaScript files.
- The website uses Netlify's CDN delivery.

## Performance Testing

The website was tested using Google Lighthouse in Chrome Incognito mode. Both tests were conducted using Navigation mode, Desktop settings, and all four Lighthouse categories.

The following results were recorded:

|   Category   | Netlify (Deployed) | Localhost |
|--------------|--------------------|-----------|
Performance    |        57          |   89      |
Accessibility  |        96          |   96      |
Best Practices |        100         |   100     |
SEO            |        100         |   100     |

The Netlify deployment received a Performance score of 57, while the locally hosted website received a score of 89. Both versions received identical scores for Accessibility, Best Practices, and SEO.

These results show a difference in performance between the local and deployed versions. However, this comparison does not measure the effect of the CDN alone, as network conditions and server response times can also influence Lighthouse scores.

## Accessibility

The website uses accessibility features including:

- Semantic HTML elements such as `header`, `nav`, `main`, and `footer`.
- Alternative text for images.
- Labels associated with form fields.
- Visible keyboard focus styles.
- A skip link to help keyboard users move to the main content.
- Appropriate page language and heading structure.

## SEO

The website includes:

- Page-specific titles and meta descriptions.
- Viewport metadata for responsive display.
- A `robots.txt` file.
- An XML sitemap (`sitemap.xml`).
- Semantic HTML structure.

## Interactive Form Notes

The booking and contact forms demonstrate client-side validation. They do not send or store submitted information because a backend service has not been connected.

Tutor profiles and contact details are sample information used for the website project.
