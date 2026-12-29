# Publish Karsci’s portfolio

Open site/index.html to preview the portfolio offline. Keep the files in site together. Upload only the site directory or a ZIP of its contents with index.html at the root. For a Git build, use cloudflare/site as the output directory and skip the build command.

## Cloudflare Pages

1. Open [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) in your Cloudflare account.
2. Choose **Create application**, then **Get started** under Pages and **Drag and drop your files**.
3. Choose an available project name, for example karsci-cespedes. Drop the **site** folder into the upload area and select **Deploy site**. If prompted, select **Save and Deploy**.
4. Visit the assigned pages.dev address. Check the CV download, open a project directly in a new tab, and try a demo on your phone.
5. To use your own domain, open the Pages project, choose **Custom domains** and **Set up a custom domain**, then follow Cloudflare’s DNS prompts.

For future updates, create a new deployment in that project and upload the complete updated site. Direct Upload projects use manual uploads here. If you want automatic Git deployments, choose Git integration when creating the project instead.

[Cloudflare Direct Upload documentation](https://developers.cloudflare.com/pages/get-started/direct-upload/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## Editing

The site uses plain HTML, CSS and JavaScript. No build command, sign-in, API key, database or live company connection is needed. All sample activity resets when the page reloads.

- Edit index.html for the résumé. Each of the six other HTML files contains a case study. Keep the IDs and matching filenames intact.
- Edit style.css for typography and colors, analytics.svg for the illustration, and site.js for the demos and fictional data.
- To add screenshots, remove private records, employee names and internal URLs first. Save approved images in site, then add an image with meaningful alt text after the story section in its project page. Label genuine images separately from the demos.
- Replace Karsci-Cespedes-CV.pdf with a public copy using the same filename. Check both email and LinkedIn links before publishing.
- To repackage, select the contents of site and compress them together. Check that index.html is directly inside the ZIP.

From the cloudflare directory, run `node tools/build.cjs` to regenerate HTML from the template or `python tools/cv.py` to regenerate the PDF with reportlab, pypdfium2 and pypdf installed. Regenerating HTML overwrites direct HTML edits. The scripts are for editing only.

