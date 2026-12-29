# Muhammad Saadat | Full-Stack Web Developer

A pre-rendered page built with the Next.js App Router, React, strict TypeScript and CSS. The contact form sends email through a server-side route. The rest of the page works without mail credentials.

## Run locally

Use Node.js 24 and npm. From the folder containing this README, run the following in PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
```

Open [the local site](http://127.0.0.1:3000/). Stop the server with Ctrl+C before starting another one on the same port. On macOS or Linux use `npm` in place of `npm.cmd`.

## Enable email delivery

The Gmail address exported as `email` in `src/data/portfolio.ts` is both the authenticated sender and the recipient. The visitor's address is the Reply-To address. No message database is used.

1. Sign in to that account, enable [2-Step Verification](https://support.google.com/mail/answer/185833) and create a [Google App Password](https://myaccount.google.com/apppasswords) for this portfolio.
2. In the app root, set `GMAIL_APP_PASSWORD=` in the private `.env.local` file, entering the generated value after the equals sign. Keep it out of Git and chat. Never use a regular Gmail password or a public environment variable.
3. Restart the server. Submit a test inquiry and verify it arrives in the configured inbox. Use Reply to check the visitor address. On a hosted deployment, set the same private environment variable before deploying.

The route returns 503 if the secret is missing and 502 if Gmail fails. In either case the form preserves the visitor's text and displays a direct email link. An accepted submission means the mail server accepted it. Inbox placement depends on the mail provider. The route validates fields and limits attempts per server process. For multiple server instances, enable shared rate limiting at the host.

## Check a production build

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3000
```

1. Inspect the page at 360, 768 and 1440 CSS pixels and at 200% zoom. Check all eight skill groups, dates and contact details for clipping.
2. Load the URLs ending in `/#intro`, `/#skills`, `/#experience`, `/#cv` and `/#contact` directly. Check the visible heading, active link and back-to-top link.
3. Tab to the skip link and press Enter. On a narrow screen open Menu with Space, tab to a link and press Escape. Focus should return to Menu. Select a link and verify that the disclosure closes. Enable reduced motion and confirm immediate scrolling.
4. Inspect contact destinations without placing a call or sending mail. Check the console and network panel for broken assets or hydration errors.
5. Open View CV in a new tab. Verify the PDF and save it from both download links. Compare the downloaded files with the original using `Get-FileHash`. The following PowerShell check also compares the served PDF with the copy in the app.

```powershell
$file = "Muhammad-Saadat-Resume.pdf"
$response = Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:3000/$file"
$response.StatusCode
$response.Headers["Content-Type"]
$stream = [System.IO.MemoryStream]::new([byte[]]$response.Content)
(Get-FileHash -InputStream $stream).Hash -eq (Get-FileHash "public/$file").Hash
$stream.Dispose()
```

## Update the site

- Edit `src/data/portfolio.ts` for the profile, degree dates, skills, employment dates and contact links. List the current role first. Its title and employer feed the introduction. Use `YYYY-MM` for employment dates and omit the end month for an ongoing role.
- Keep the latest PDF at `public/Muhammad-Saadat-Resume.pdf`. Replace it with an unchanged copy using the same filename. All three actions share the path in the data file. Keep private handover material outside this directory and the app.
- The phone number appears only in the downloadable PDF. The email address is visible on the site.
- Edit `src/app/page.tsx` for section structure and `src/app/globals.css` for layout, colors and breakpoints. The laptop scene lives in `src/components/Workstation.tsx` and `src/components/workstation.css`. Test its pause button and reduced-motion mode. The contact handler lives in `src/app/api/contact/route.ts`. Metadata lives in `src/app/layout.tsx` and the monogram in `src/app/icon.svg`.
- Run the production checks again after edits.

## Optional Vercel deployment

When ready to publish, put only this app directory in a repository, including `package-lock.json`. Import the repository into Vercel and select the directory containing this `package.json` as the root. Use the Next.js preset and default build settings. Check the preview, especially the PDF links and public contact details, before promoting it to production. Add a canonical URL in the layout only after the final domain is known.
