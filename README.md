# Ben Rad: Engineering Portfolio (Jekyll)

## Publish on GitHub Pages

1. Sign in to GitHub and create a new **public** repository.
   - Name it `YOUR-USERNAME.github.io` to get the address `https://YOUR-USERNAME.github.io/`.
   - Any other name works too, and the address becomes `https://YOUR-USERNAME.github.io/REPO-NAME/`.
2. Unzip the download. On the new repository page choose **uploading an existing file**
   (or **Add file > Upload files**).
3. Open the unzipped folder, select **everything inside it**, and drag it onto the page.
   Drag the contents, not the outer folder: `_config.yml` must be at the top level of the repository.
4. Click **Commit changes**.
5. Go to **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**,
   then branch **main** and folder **/ (root)**, and save.
6. Wait a few minutes, then reload that page to see your site's address.

## Add your photos

Easiest way, all on github.com:

1. Open the image folder, for example `assets/images/projects/kawasaki-rebuild/`, and upload your photo.
2. Open the matching file, for example `_projects/kawasaki-rebuild.md`, click the pencil icon,
   and change the path: `cover.svg` to `cover.jpg`. Do the same for gallery photos and captions.
3. Commit. The site rebuilds by itself.

Your own portrait: upload to `assets/images/`, then change `photo:` in `_config.yml`.

Tips:

- File names are case-sensitive: `Cover.JPG` and `cover.jpg` are different files.
- Use JPG or PNG. iPhone HEIC files will not display, so export them as JPG first.
- Resize large photos to about 1600 px wide so pages load quickly.
- To add more gallery photos, copy an `- image:` line and its `caption:` line, keeping the indentation.

## Edit text

| What | Where |
| --- | --- |
| Email, LinkedIn, resume button | `_config.yml` |
| Home page introduction | `index.html` |
| About page | `about.md` |
| Experience, education, skills | `experience.md` |
| Each project | `_projects/` |
| Colors and fonts | `assets/css/style.css` |

Text in `[square brackets]` is a prompt for you to replace.

## Add another project

Copy a file in `_projects/`, rename it, and edit the lines at the top. `order:` sets its position.
