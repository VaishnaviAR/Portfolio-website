# Vaishnavi A R — Portfolio Website

A personal portfolio website built with React for **Vaishnavi A R**, a Full Stack Java Developer with 1+ year of experience at Infosys.

This repository contains the source code for the portfolio website, including the profile, skills, work experience, projects, achievements, education, and contact sections.

## About this portfolio

- Name: **Vaishnavi A R**
- Role: **System Engineer at Infosys Ltd.**
- Focus areas: Java, Spring Boot, Angular, React.js, SQL, AWS, GCP, Docker, Kubernetes, DevOps, machine learning
- Contact: **vaishnaviar31@gmail.com**

## Portfolio sections

- Summary and Greeting
- Skills
- Education
- Work Experience
- Open Source / GitHub Profile
- Big Projects
- Achievements and Certifications
- Contact
- Resume

## Getting Started

To run this portfolio locally, clone this repository and install dependencies:

```powershell
git clone https://github.com/VaishnaviAR/Portfolio-website.git
cd Portfolio-website
npm install
npm start
```

Then open `http://localhost:3000` in your browser.

## Project structure

- `src/portfolio.js` — main portfolio content and profile data
- `src/_globalColor.scss` — global color theme and styling
- `src/assets/` — images and Lottie animations
- `src/containers/` and `src/components/` — UI sections and portfolio layout
- `.github/workflows/deploy.yml` — GitHub Actions deployment workflow

## Customize your portfolio

To update the portfolio content, edit `src/portfolio.js`:

- `greeting` — title, subtitle, resume link
- `socialMediaLinks` — GitHub, LinkedIn, email, and other links
- `skillsSection` — skill list and labels
- `educationInfo` — school and degree information
- `workExperiences` — jobs, roles, descriptions, and dates
- `bigProjects` — project cards and links
- `achievementSection` — awards and certifications
- `contactInfo` — phone and email

To change the look and colors, update `src/_globalColor.scss`.

## Formatting and linting

This project uses Prettier for formatting.

- Check formatting: `npm run check-format`
- Fix formatting: `npm run format`

## Deployment

This project can be deployed with GitHub Pages or GitHub Actions.

The workflow file is located at `.github/workflows/deploy.yml` and is configured to build the site and deploy the `build` folder to the `gh-pages` branch.

If you use GitHub Actions, make sure the workflow has write permission for repository contents. The current workflow already includes:

```yaml
permissions:
  contents: write
```

## Notes for this repository

- `displayMediumBlogs` is currently set to `false`, so blog content is hidden.
- `talkSection` and `podcastSection` are disabled by default.
- `openSource.showGithubProfile` is enabled to show GitHub profile content.

## Useful commands

```powershell
npm start          # start the local development server
npm run build      # build the production site
npm run deploy     # deploy with gh-pages (if configured)
npm run check-format # verify formatting with Prettier
npm run format     # format files with Prettier
```

## Contact

If you want to update the portfolio content or styling, edit `src/portfolio.js` and `src/_globalColor.scss`.

For questions, reach out at **vaishnaviar31@gmail.com**.
