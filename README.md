# ESMI Website

Website project for **ExcelCare Sports Medicine Institute (ESMI)** at ExcelCare Hospital, Banashankari. The site introduces sports medicine, arthroscopy, joint preservation, rehabilitation, and appointment enquiries.

Repository: [Chaithanya15/ESMI-Website](https://github.com/Chaithanya15/ESMI-Website)

## Technology

The supplied navigation component uses:

- React with JavaScript/JSX and hooks.
- React Router (`react-router-dom`) for page and section navigation.
- Lucide React (`lucide-react`) for icons.
- CSS for navigation styling.

## Navigation

The navigation component includes desktop dropdowns, a mobile menu, telephone and email links, and an appointment section link. Menus close when the route changes, when the user clicks outside the header, or when Escape is pressed.

### Page destinations

These paths are referenced by the navigation; each requires a matching route and page component in the application.

| Page | Path |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Core Sports Medicine Surgery | `/core-sports-medicine-surgery` |
| Non-Surgical Sports Medicine | `/non-surgical-sports-medicine` |
| Orthobiologics & Regenerative Therapies | `/orthobiologics` |
| Rehabilitation & Performance | `/rehabilitation` |
| Shoulder Arthroscopy — Latarjet / Bone Block | `/shoulder-arthroscopy-latarjet-bone-block` |

The supplied component maps the Latarjet / Bone Block procedure to a dedicated page. Other surgery entries fall back to the general surgery overview unless an explicit destination is supplied.

The appointment button navigates to `/#appointment`; the homepage must provide an element with `id="appointment"` and handle scrolling to it. This navigation alone does not implement appointment submission or confirmation.


(Once new pages are then we wil map to repective pages )
## Referenced files and assets

| Reference | Purpose |
| --- | --- |
| `src/data/navigation` | Navigation data, inferred from the component's relative import |
| `src/styles/navbar.css` | Navigation styles, inferred from the component's relative import |
| `src/pages/AboutPage.jsx` | About page referenced by the component comment |
| `/images/logo/esmi-logo.jpg` | Public logo URL used in the header |

Keep navigation labels and destinations in sync with the application's router. Preserve approved logos, brand colors, images, and clinical content when updating the site.

## Local setup

1. Clone the repository and enter its folder:

   ```bash
   git clone https://github.com/Chaithanya15/ESMI-Website.git
   cd ESMI-Website
   ```

2. Check `package.json`, the lockfile, and any Node version file for the required runtime and package manager.
3. For an npm project with a committed `package-lock.json`, install dependencies with:

   ```bash
   npm ci
   ```

   If an npm project has no lockfile, use `npm install`.

4. List the available scripts:

   ```bash
   npm run
   ```

5. Run the development, build, and validation scripts defined in `package.json`. For example, use `npm run dev` and `npm run build` only if those scripts exist.

The supplied reference contains a navigation component, not the full repository or package manifest. Exact scripts, dependency versions, build tooling, and deployment configuration have not been verified.

## Contact form submissions

The contact form sends submissions through Web3Forms. Copy `.env.example` to `.env.local`, set `VITE_WEB3FORMS_ACCESS_KEY` to the access key from your Web3Forms dashboard, then restart the Vite development server. `.env.local` is ignored by Git. Configure the notification recipient in the Web3Forms dashboard.

## Updating the website

Before committing, review changes and ensure dependency folders, generated output, and private environment files are excluded by `.gitignore`.

From an existing repository checkout with its upstream configured:

```bash
git status
git add README.md
git commit -m "Add ESMI website README"
git pull --rebase
git push
```

Stage any additional website files explicitly when they are ready to commit. If a rebase reports conflicts, resolve them and run `git rebase --continue` before pushing.

## Release checks

- Run the configured build and validation scripts.
- Confirm each navigation destination opens the intended page.
- Check mobile menus, desktop dropdowns, outside-click dismissal, and Escape dismissal.
- Confirm the appointment button reaches the appointment section.
- Verify telephone and email links against the hospital's approved contact details.
- Confirm the logo loads and text remains readable across screen sizes.
- For history-based routing, configure hosting to serve the application entry point for client routes; verify direct links and page refreshes.

## Contact references

The supplied navigation component includes:

- Telephone: `6362496493`
- Email: `esmi.excelcare@gmail.com`

Confirm these details with ExcelCare before publishing changes.
