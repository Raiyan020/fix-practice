# Bug-Fix Case Study: Sunrise Bakery Site

A practice project for my "fix and finish AI-built websites" service. I started with a deliberately broken website for a made-up bakery, found the problems the way a customer would, collected evidence, and fixed them with an AI coding tool, then checked every fix myself.

The site is fictional and the bugs were planted for practice. The process is the same one I'd use on a real project.

## The five problems

| What I noticed | What was wrong | The fix |
|---|---|---|
| The phone menu button did nothing | The script looked for the button under a different name than the page used (console error: `Cannot read properties of null`) | Matched the name in the script to the page |
| The "Services" link went nowhere | The link had a typo and pointed to a section that doesn't exist | Corrected the spelling |
| A broken image icon in the About section | The photo file was missing (console error: `ERR_FILE_NOT_FOUND`) | Replaced the missing image with a clean placeholder, marked for a real photo later |
| Card text was pale grey and hard to read | Text color failed contrast guidelines | Changed to the site's dark text color |
| Sideways scrolling on a phone | The cards had a fixed width wider than a phone screen | Made the cards stack on small screens and sit side by side on wide ones |

## How I worked

1. **Used the site like a visitor**, on a computer and in phone view, and wrote down every symptom.
2. **Gathered evidence** from the browser's console, which named the cause of two of the bugs.
3. **Saved a "before" checkpoint** in Git so nothing could be lost.
4. **Gave the AI the symptoms and exact error messages**, a rule to make the smallest possible change, and a list of things not to touch (design changes were out of scope).
5. **Checked each fix myself** in the browser, on desktop and in phone view, and confirmed the console was clean.
6. **Saved the "after" version**, so the commit history shows the change.

## Other issues I noticed (not fixed, as they were out of scope)

- The mobile menu doesn't close when a link is tapped.
- The mobile menu position assumes a fixed header height.
- Keyboard focus outlines would help accessibility.

On a real job, I'd list these for the client to decide on, instead of changing things they didn't ask for.

## Tools

HTML, CSS, JavaScript, Git, browser developer tools, and an AI coding assistant (OpenCode).