![Forbidden Lands Theme](./images/screenshot.webp)

An [Obsidian](https://obsidian.md) theme for desktop, mobile, and tablet for the award-winning tabletop role playing game, [Forbidden Lands](https://freeleaguepublishing.com/games/forbidden-lands/), published by [Free League](https://freeleaguepublishing.com/).

## About

- [Screenshots](#screenshots)
- [Installation](#installation)
- [Callouts](#callouts)
- [Contributing](#contributing)
- [Notice](#notice)

## Screenshots

**Light** and **Dark** styles.

![Styles](./images/light-dark.webp)

**FBL-themed callouts** using Free League Workshop assets with **helper attributes** to provide additional layout options.

![Callout examples](./images/callouts.webp)

**Free League Workshop** helper class for the official workshop image.

![Free League Workshop logo example](./images/community-content.webp)

## Installation

- Open Obsidian Settings
- Go to `Appearance` and click `Manage`
- Under community themes search for "Forbidden Lands" or "FBL" and click `Use`

Have a question? Join the Github [Discussions](https://github.com/wmudge/forbidden-lands-theme/discussions).

## Callouts

Adjust the styling of callouts with easy CSS attributes.

| Attribute | Description |
| --- | --- |
| `fbl` | Add parchment borders to callout |
| `fbl-skull` | Add a skull header to callout |
| `fbl-shield` | Add a shield, axe, and club header to callout |

<img src="./images/fbl.jpg" width="48%" style="float: right;" />

```markdown
> [!fbl] Lorem ipsum dolor
> Praesent laoreet tincidunt sem eget condimentum. Nullam
> vitae justo in mauris eleifend tempor sed in mauris. Vestibulum
> ante ipsum primis in faucibus orci luctus et ultrices posuere
> cubilia curae; Etiam risus ligula, viverra ac ullamcorper vitae,
> maximus nec magna.
> Praesent malesuada consequat suscipit. Phasellus id auctor elit.
> Morbi consectetur euismod scelerisque. Nunc fringilla non
> lacus sed lacinia. Donec quis velit vel enim imperdiet pulvinar
> eget quis neque. Donec non gravida risus. Fusce ultricies, nibh
> eget luctus dapibus, ex metus dictum risus, eget lobortis nulla
> ipsum ac tortor.
```

<br clear="both" />

<img src="./images/fbl-skull.jpg" width="48%" style="float: right;" />

```markdown
> [!fbl-skull] Lorem ipsum dolor
> Praesent laoreet tincidunt sem eget condimentum. Nullam vitae justo in mauris eleifend tempor sed in mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam risus ligula, viverra ac ullamcorper vitae, maximus nec magna.
> Praesent malesuada consequat suscipit. Phasellus id auctor elit. Morbi consectetur euismod scelerisque. Nunc fringilla non lacus sed lacinia. Donec quis velit vel enim imperdiet pulvinar eget quis neque. Donec non gravida risus. Fusce ultricies, nibh eget luctus dapibus, ex metus dictum risus, eget lobortis nulla ipsum ac tortor.
```

<br clear="both" />

<img src="./images/fbl-shield.jpg" width="48%" style="float: right;" />

```markdown
> [!fbl-shield] Lorem ipsum dolor
> Praesent laoreet tincidunt sem eget condimentum. Nullam vitae justo in mauris eleifend tempor sed in mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam risus ligula, viverra ac ullamcorper vitae, maximus nec magna.
> Praesent malesuada consequat suscipit. Phasellus id auctor elit. Morbi consectetur euismod scelerisque. Nunc fringilla non lacus sed lacinia. Donec quis velit vel enim imperdiet pulvinar eget quis neque. Donec non gravida risus. Fusce ultricies, nibh eget luctus dapibus, ex metus dictum risus, eget lobortis nulla ipsum ac tortor.
```

<br clear="both" />

---

Adjust the layout of callouts with CSS attributes as well.

| Attribute | Description |
| --- | --- |
| `left` | Float callout to left |
| `right` | Float callout to right |
| `small` | Set 1/3 width to callout |
| `big` | Set 2/3 width to callout |
| `full` | Set full width to callout |

```markdown
> [!fbl | left] Left
> Callouts can be flushed left or right 
> or simply inline. 
```

![fbl | left](./images/fbl-left.jpg)

```markdown
> [!fbl | right] Right
> Callouts can be flushed left or right 
> or simply inline. 
```

![fbl | right](./images/fbl-right.jpg)

```markdown
> [!fbl | small] Small
> Praesent laoreet tincidunt sem eget condimentum. Nullam vitae justo in mauris eleifend tempor sed in mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam risus ligula, viverra ac ullamcorper vitae, maximus nec magna.  
```

![fbl | small](./images/fbl-small.jpg)

```markdown
> [!fbl | big] Big
> Praesent laoreet tincidunt sem eget condimentum. Nullam vitae justo in mauris eleifend tempor sed in mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam risus ligula, viverra ac ullamcorper vitae, maximus nec magna.  
```

![fbl | big](./images/fbl-big.jpg)

```markdown
> [!fbl | full] Full
> Praesent laoreet tincidunt sem eget condimentum. Nullam vitae justo in mauris eleifend tempor sed in mauris. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam risus ligula, viverra ac ullamcorper vitae, maximus nec magna.  
```

![fbl | full](./images/fbl-full.jpg)

If you don't use `small`, `big`, or `full` with one of the layout attributes, i.e. `left`, `right`, then the callout will size to fit the contents. You can use line breaks to control the width.

![fbl | right](./images/fbl-variable.jpg)

```markdown
> [!fbl | right] Lorem ipsum dolor
> Praesent laoreet tincidunt sem eget condimentum.
> Nullam vitae justo in mauris eleifend tempor sed
> in mauris. Vestibulum ante ipsum primis in faucibus
> orci luctus et ultrices posuere cubilia curae; Etiam
> risus ligula, viverra ac ullamcorper vitae, maximus
> nec magna.
```

---

Add the [Free League Workshop](https://help.drivethrurpg.com/hc/en-us/articles/12723258160919-Free-League-Free-League-Workshop) community content image with CSS classes.

| Class | Description |
| --- | --- |
| `fbl-workshop` | Place the Workshop image |

![fbl-workshop](./images/fbl-workshop.jpg)

```markdown
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent laoreet tincidunt sem eget condimentum. Nullam vitae justo in mauris eleifend tempor sed in mauris. 

<div class="fbl-workshop" style="float:right" />

Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Etiam risus ligula, viverra ac ullamcorper vitae, maximus nec magna. Vestibulum nulla nulla, maximus sit amet felis ac, iaculis vulputate elit. Vestibulum aliquet nisi ut placerat consequat. Donec at nisl in lacus hendrerit accumsan. Maecenas semper leo in dolor blandit, at ultricies mauris viverra.
```

## Building

The theme uses a build process to compile WEBP images into base64 data URIs for the final `theme.css` file.

**Project Structure:**
- `src/theme.css` - Main theme CSS with styles and logic
- `src/theme-variables.css` - CSS variables with image references
- `src/content/*.webp` - Source WEBP images
- `theme.css` - Built output file with embedded base64 images

**Build Process:**

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the theme:
   ```bash
   npm run build
   ```

The build process uses Webpack to:
- Process the `@import` statement in `src/theme.css`
- Convert all WEBP images in `src/content/` to base64 data URIs
- Generate the final `theme.css` with all images embedded

**CSS Design:**

The theme uses CSS custom properties (variables) for all images, allowing easy theme switching between light and dark modes. Images are referenced in `src/theme-variables.css` as file paths during development, then compiled to data URIs in the build output.

Example:
```css
/* In src/theme-variables.css */
--fbl-title-light: url('./content/fbl-title-light.webp');

/* After build in theme.css */
--fbl-title-light: url(data:image/webp;base64,...);
```

## Contributing

If you would want to enrich the theme or have found a bug and can provide a fix, just open a pull request. Have a question? A comment? A cool screenshot of your latest adventure site vault? Join the Github [Discussions](https://github.com/wmudge/forbidden-lands-theme/discussions)!

## Notice

This product was created under license. Forbidden Lands and its logo, are trademarks of Fria Ligan AB.

This work contains material that is copyright Fria Ligan AB and/or other authors. Such material is used with permission under the Community Content Agreement for Free League Workshop.

All other original material in this work is copyright 2025 by Webster Mudge and published under the Community Content Agreement for Free League Workshop.

**IM Fell English**

Copyright (c) 2010, Igino Marini (mail@iginomarini.com)
This Font Software is licensed under the SIL Open Font License, Version 1.1 . This license is copied below, and is also available with a FAQ at: https://openfontlicense.org

All images are sourced from the MS Word Templates provided through the [Free League Workshop](https://help.drivethrurpg.com/hc/en-us/articles/12723258160919-Free-League-Free-League-Workshop) program.

<p align="center">
  <a href="https://help.drivethrurpg.com/hc/en-us/articles/12723258160919-Free-League-Free-League-Workshop"><img alt="Free League Workshop" width="300" src="./images/free-league-workshop.webp"></a>
</p>
