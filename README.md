# Devfolio | Static developer portfolio

SaiKet Systems Full Stack Development Internship · Task 1 · Static Portfolio Website with a Theme

This responsive, single-page portfolio introduces an aspiring full stack developer, presents the completed portfolio and five project concepts, and records the internship assignment. Its objectives are to practice semantic HTML, responsive layout, accessible interactions, and browser-side validation in a site that can run directly from static files.

| Internship detail | Value |
| --- | --- |
| Company | SaiKet Systems |
| Position | Full Stack Development Intern |
| Duration | November 30, 2026 – December 30, 2026 |
| Work mode | Remote |
| Supplied status | In Progress |

## Run with VS Code Live Server

1. Open the **Task-01-Static-Portfolio** folder in VS Code.
2. In Extensions, install **Live Server** by Ritwick Dey if needed.
3. Right-click **index.html** in Explorer and choose **Open with Live Server**.
4. Edit a file and save it. Live Server refreshes the preview at the local address it opened.

For a quick preview, double-click `index.html`. Use Live Server when testing saved theme preferences because browsers can handle storage differently for local files. All fonts, icons, illustrations, and styles ship with the site. There is no build or package installation step.

## Project structure

```text
Task-01-Static-Portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── bootstrap-grid.min.css
│   ├── bootstrap-icons.css
│   └── Bootstrap-LICENSE.txt
├── js/
│   └── script.js
├── assets/
│   ├── fonts/       Inter variable font and license
│   ├── icons/       Favicon, Bootstrap Icons font and license
│   └── images/      Original pixel-art workstation
├── README.md
└── .gitignore
```

## Section-by-section guide

| Section | How it works | How to customize it |
| --- | --- | --- |
| Navigation | Fragment links jump to section IDs. Sticky positioning keeps the header visible. JavaScript selects the current section and sets `aria-current`. The mobile button exposes its state with `aria-expanded`. | Keep each link’s fragment aligned with its destination ID. Edit the Devfolio wordmark in the header and footer. |
| Hero | A CSS grid places text beside the workstation artwork. On phones the two columns stack. The name uses a gradient clipped to the text. A short typing sequence displays two roles. | Replace **Devfolio** in the heading, page title, About card, and footer. Edit the introduction, the role strings in JavaScript, and the initial role in HTML. |
| About | A semantic heading introduces the biography. The initials tile provides a profile-image placeholder. | Replace the **DF** monogram, edit its accessible label, and update the current focus. To use a photo, replace the initials tile with an image and give it descriptive alt text. |
| Skills | The `skills` array groups example technologies into four cards. JavaScript creates elements and assigns their labels with `textContent`. | Remove any technology you have not learned from the relevant `items` array. Update the introductory line when the list represents your own skills. |
| Projects | The `projects` array supplies each card’s illustration icon, description, and badges. A filter compares the card’s category with the selected button, sets `hidden`, and announces the visible count. | Edit the example titles, descriptions, stacks and categories. Use `web` or `ai`. Add a real `live` or `repo` property when a destination exists. Set `status` only when the displayed project state changes. |
| Internship | A definition list associates each detail with a label. The status is supplied text, so it stays under your control. | Update the dates and status in HTML when appropriate. The status badge in the hero is separate. |
| Contact | Visible labels, individual error messages, and keyboard focus guide visitors through the demo. Bootstrap 5 grid classes arrange the two short fields side by side on wider screens. | Edit the field attributes and JavaScript validation together. Keep each error ID paired with its input’s `aria-describedby`. |
| Footer | Quick links use the same section IDs as the main navigation. The browser supplies the current year. Back to top targets the hero. | Edit the brand and copyright name, and configure social destinations once in JavaScript. |

### Add your résumé and profiles

At the top of `js/script.js`, the `profile` object has three empty strings. Set `github` and `linkedin` to your own profile URLs when available. To enable the download, place your résumé PDF in `assets/` and set `resume` to its relative path, for example `assets/resume.pdf`. The same configuration updates both sets of social links. Empty destinations remain disabled.

### Theme and motion

The project uses HTML5, CSS3, vanilla JavaScript, Bootstrap 5 grid utilities, Bootstrap Icons, and the Inter typeface from the Google Fonts collection. Change the CSS custom properties at the top of `css/style.css` to adjust each palette. The toggle changes the root element’s `data-theme` attribute, then saves the choice under `devfolio-theme` in localStorage.

Section reveals use IntersectionObserver. Short transitions add hover feedback, and a thin header indicator tracks scroll progress. The reduced-motion media query removes scrolling and reveal animations. JavaScript checks the same preference before typing roles. Keyboard users can tab through active controls, skip to the main content, and dismiss the mobile menu with Escape.

## Contact form validation

Submitting runs a local validation routine. Every field is required, and leading or trailing spaces do not count toward its minimum length.

| Field | Rule |
| --- | --- |
| Full Name | At least 2 characters |
| Email Address | Browser email syntax check plus a domain with a dot |
| Subject | At least 5 characters |
| Message | At least 10 characters |

An invalid submission highlights each invalid field, displays its own error, and focuses the first one. After an attempt, typing rechecks the edited field and clears its error as soon as it is valid. A successful submission resets the form and announces confirmation. The submit handler prevents navigation in both cases. The form sends no email and stores no contact details.

## Screenshots for your submission

| Screenshot slot | Capture after personalization |
| --- | --- |
| Desktop hero | Your name, workstation art, navigation, and primary actions at 1440 px |
| Phone layout | Stacked hero and expanded menu at 375 px |
| Project filtering | Artificial Intelligence selected with its single sample card |
| Contact feedback | One invalid example, followed by the demo success message |

## Deployment

**GitHub Pages.** Put the contents of this task folder in the root of a dedicated GitHub repository, with `index.html` at the top level. Push to your chosen branch. In **Settings → Pages**, choose **Deploy from a branch**, select that branch and **/(root)**, then save. Open the address GitHub provides after deployment. [GitHub Pages publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

**Vercel.** Import the Git repository as a new project. If the repository contains the larger internship workspace, set the Root Directory to `Task-01-Static-Portfolio`. If it contains only this folder’s contents, keep the repository root. Select the **Other** framework preset, leave the build command empty, serve the project root (`.`) as the output directory, and deploy. Check the resulting page, artwork, and navigation. [Vercel build and output settings](https://vercel.com/docs/builds/configure-a-build)

## Internship video walkthrough

1. **Introduce the assignment.** Give the company and task name, then show the desktop hero and explain the editable identity fields.
2. **Demonstrate responsive navigation.** Jump to Skills or Projects. Resize to 375 px, open the hamburger menu, and select a section.
3. **Show persistent preferences.** Switch the theme and reload the page so the viewer can see the saved choice.
4. **Explore project concepts.** Select Artificial Intelligence, then All. Point out the completed portfolio and the five concepts and explain where the eventual project and repository URLs go.
5. **Demonstrate validation.** Submit the empty form, correct each error with example data, then show the confirmation and reset. Explain that no email was sent.
6. **Show one maintainable design choice.** Open the skills array or a theme custom property, change one value, save, and show the result. Finish with the internship section.

## Learning outcomes

After customizing the portfolio, you should be able to explain how section IDs connect navigation to content, how media queries change a layout, how reusable data drives cards, how browser storage preserves a preference, and how accessible validation guides someone through correcting a form.

## Verification

Tested in headless Chrome on Windows at **320, 375, 768, 1024, and 1440 px**. Checks covered document overflow, key element bounds, separation of hero text and artwork, mobile navigation and active section, back to top, font and illustration loading, saved theme after reload, filter counts (6 / 5 / 1), disabled destinations, all contact validation rules, error clearing, form reset, and the success message. Desktop and mobile screenshots were visually reviewed. These checks used emulated viewports. Physical devices, Safari, Firefox, screen-reader output, Live Server itself, and hosting deployments were not tested.
