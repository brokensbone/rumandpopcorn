---
categories: ["Tech"]
title: Updated tech stack
date: 2026-12-30
draft: true
---

Back in 2023 I wrote a nice [summary of how this blog was hosted](/2023/08/webstack/). I'd just gone all in on containers, running the whole thing in a Docker Compose stack. The site itself was built by Jekyll, and it all ran on a cloud VM I ran.

Things look very different now. Until now that write-up was still linked from the [About page](/about/), so it felt like high time for a new version.

The build itself was moved to Hugo back at the start of 2025. [I did write a post about this bit](/2025/02/hugo/). Pushing two years later, I'm very pleased with my choice: Hugo has been rock solid in the best possible way. It's mostly stayed out of my way and the few times I have had to interact with it, it's been easy to understand. Big fan.

The much bigger change has been entirely ditching any self-hosting of this site and just moving to 'serverless' cloud offerings. I did this in AWS first, with Amplify, but switched to Cloudflare because it was a) even simpler to configure, b) totally, entirely free (!) and c) not Amazon.

The whole infrastructure is code now, which makes it very easy to change, re-use and so on. There are a handful of other config lines but essentially [these 100 or so lines of code](https://github.com/brokensbone/rumandpopcorn/blob/main/infra/cloudflarepages.py) are the whole thing. It says "Hey Cloudflare. Please build a site out of this repo, by running this command".

The auto-build is the thing that really sings though. Whilst reproducible builds and containerisation were the joys of my `$PREVIOUS_JOB`, the real learning of `$CURRENT_JOB` was just how good an automated CI/CD pipeline could be. Writing posts is now an absolute breeze. I do nothing except [write plain text](https://raw.githubusercontent.com/brokensbone/rumandpopcorn/main/rnp/content/posts/2026-12-30-tech-stack.md) and push it to GitHub. From there, Cloudflare builds a private preview of my site and then, when tests have run and the PR is merged, it builds the real version and puts it live.

Now I have literally no-one to blame for not writing more posts except myself...
