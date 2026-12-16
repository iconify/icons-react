import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a2in40bhk {
  fill: var(--svg-color--f79ebc, #f79ebc);
  d: path("m23 8.3l.12-.43a4.5 4.5 0 0 0-2.53-1.52c1.92 4.1-8.1 3.2-10.95 3.38a2.8 2.8 0 0 0-2.3 1.19a14 14 0 0 1 2-.71C13.83 9.14 21.1 13.63 23 8.28");
}

.a3q9aqbeq {
  stop-color: var(--svg-color--f9719f, #f9719f);
}

.asbrk4bym {
  stop-color: var(--svg-color--ff7da9, #ff7da9);
}

.be9jgibml {
  fill: var(--svg-color--eb5e8e, #eb5e8e);
  d: path("M25.12 12.85c-.94 5.67-9.6 3.7-14.07 5.26a1 1 0 0 0-.5.21c3.6 1.16 8 1.4 10.94.42c3.69-1.23 5.36-4.14 3.63-5.89");
}

.cyge3_beq {
  stop-color: var(--svg-color--f697b7, #f697b7);
}

.ei1hit9fe {
  stop-color: var(--svg-color--ff5c93, #ff5c93);
}

.ez0vm-byg {
  fill: var(--svg-color--48a2ad, #48a2ad);
  d: path("M27 17c.48-.27.76-.11.61.33c-.6 1.43-.95 3.05-1.45 4.57c-.4 1.3-.8 2.8-1.3 4.1c-.4.8-1 1.4-1.8 1.7c-2.1 1.1-4.4 1.7-6.8 1.7h-.1v-9.2c0 .1.1.2.1.4c.1-.5.5-.9 1-.9c.6 0 1 .3 1 .8c.1-.5.5-.9 1-1s1 .2 1 .7c0-.6.5-1 1-1.1s1 .1.8.6c.2-.6.6-1 1.1-1.2c.6-.1 1 .1.8.6c.2-.5.6-1 1.1-1.2c0-.1-.7-1.1-.7-1.2c.2-.45.58-.74 1.03-.8c.44-.05.88.15 1.14.51q.3.28.3.68z");
}

.fsi2bjrqu {
  stop-color: var(--svg-color--52423c, #52423c);
}

.fw57dkbri {
  stop-color: var(--svg-color--fc709f, #fc709f);
}

.ljx04zd9j {
  d: path("M16.17 23.14c5.8 0 10.55-1.9 10.55-4.24S22 14.66 16.17 14.66S5.62 16.56 5.62 18.9s4.7 4.24 10.55 4.24");
}

.mewb-bbul {
  stop-color: var(--svg-color--f887ad, #f887ad);
}

.ndqe6kbyg {
  stop-color: var(--svg-color--ff85ae, #ff85ae);
}

.pn12dbbnq {
  stop-color: var(--svg-color--4bddf3, #4bddf3);
}

.rrzmvybmj {
  stop-color: var(--svg-color--45cee3, #45cee3);
}

.s51_ysbri {
  stop-color: var(--svg-color--ff669a, #ff669a);
}

.sdhbb3-yf {
  fill: var(--svg-color--f77ca5, #f77ca5);
  d: path("M14.9 7.21c2.21-1.38 2.1-3.4 1-5.11a.3.3 0 0 0-.13.35a2 2 0 0 1 .07 1.87c-.64.9-1.8 1.13-3.74 2.2s-2.54 2-2.67 3.22a.3.3 0 0 0 .2.3a6 6 0 0 0 1.16.4c.69-1.6 2.63-2.44 4.11-3.23");
}

.so79i7oog {
  stop-color: var(--svg-color--ffb0cb, #ffb0cb);
}

.tigjwpbct {
  stop-color: var(--svg-color--f78fb2, #f78fb2);
}

.tj6tf0bzx {
  stop-color: var(--svg-color--f878a3, #f878a3);
}

.u5qj01btg {
  stop-color: var(--svg-color--f383a9, #f383a9);
}

.ui6g4s49h {
  d: path("M19.74 4.64a11 11 0 0 0-3.52-2.55a.3.3 0 0 0-.28 0c1.06 1.71 1.18 3.72-1 5.11c-1.47.73-3.42 1.63-4.07 3.23a12 12 0 0 0 2.7.4c2.82.04 6.62-.1 7.27-1.22s.07-3.7-1.1-4.97");
}

.uk858s5ap {
  stop-color: var(--svg-color--7a4c33, #7a4c33);
}

.v8rvhsb9f {
  stop-color: var(--svg-color--f0769f, #f0769f);
}

.vjv-6hbhm {
  stop-color: var(--svg-color--4fe8ff, #4fe8ff);
}

.w35d4l4ii {
  d: path("M25.13 12.85a3 3 0 0 0-.73-.55s-6.7 2.2-11.4 2s-4-.8-6.36.7c0 0-.65.93.14 1.5a14 14 0 0 0 3.78 1.8a1 1 0 0 1 .49-.2c4.46-1.54 13.14.43 14.08-5.25");
}

.w87hhobqr {
  d: path("M23.43 8.51a2 2 0 0 0-.28-.64a2 2 0 0 1-.13.41c-1.92 5.35-9.2.86-13.67 1.93a14 14 0 0 0-2 .71a3.3 3.3 0 0 0-.54 1.69c2.9-.9 5.1 0 10.7.1s6.32-2.52 5.92-4.2");
}

.y7l48gbns {
  d: path("M27 18.6v-.02c.51-.2.77-.05.61.4c-.73 2.13-1.47 4.24-2.09 6.41c-.16 1-.61 1.93-1.3 2.68a6 6 0 0 1-1.89.93a19 19 0 0 1-6.17.88v-8.17v.05c0-.4.5-.8 1-.8c.56-.01.96.31.96.74c.1-.5.54-.86 1.05-.88c.55-.06.95.23.9.66c.13-.52.56-.91 1.09-1c.55-.1.92.15.84.59a1.6 1.6 0 0 1 1.18-1.05c.54-.15.88.07.77.52a2 2 0 0 1 1.17-1.15c.5-.19.84 0 .7.46c.22-.55.64-1 1.18-1.25");
}

.zjd9ajbnm {
  d: path("M23.22 8.66a3.1 3.1 0 0 1 1.28 2.71c0 2-1.63 4.48-8.84 3.76s-9-.11-9-.11s-2.19-3 2.38-3c4.1 0 10.2.5 11.6-.4c2.2-1.3 2.2-1.4 2.6-3");
}
</style><defs><linearGradient id="SVGx89NmcXN" x1="6" x2="25" gradientUnits="userSpaceOnUse"><stop offset="0" class="ndqe6kbyg"/><stop offset=".3" class="asbrk4bym"/><stop offset=".8" class="s51_ysbri"/><stop offset="1" class="ei1hit9fe"/></linearGradient><linearGradient id="SVGTLLqxbEL" x1="6" x2="24" href="#SVGx89NmcXN"><stop offset="0" class="so79i7oog"/><stop offset=".8" class="u5qj01btg"/><stop offset="1" class="v8rvhsb9f"/></linearGradient><linearGradient id="SVGDBdxIbcx" x1="14" x2="22" href="#SVGx89NmcXN"><stop offset="0" class="cyge3_beq"/><stop offset=".3" class="tigjwpbct"/><stop offset=".9" class="tj6tf0bzx"/><stop offset="1" class="a3q9aqbeq"/></linearGradient><linearGradient id="SVGoe5EPenD" x1="7" x2="24" href="#SVGx89NmcXN"><stop offset="0" class="tigjwpbct"/><stop offset=".3" class="mewb-bbul"/><stop offset=".7" class="fw57dkbri"/><stop offset="1" class="ei1hit9fe"/></linearGradient><linearGradient id="SVG9unmteEQ" x1="0" x2="0" y1="20" y2="29" href="#SVGx89NmcXN"><stop offset="0" class="vjv-6hbhm"/><stop offset=".5" class="pn12dbbnq"/><stop offset="1" class="rrzmvybmj"/></linearGradient><radialGradient id="SVGy3gxjvpP" gradientTransform="matrix(.6119 0 0 .3906 4.34 14.1)" href="#SVGx89NmcXN"><stop offset=".5" class="uk858s5ap"/><stop offset="1" class="fsi2bjrqu"/></radialGradient></defs><g transform="translate(-.3 -.07)scale(1.0061)"><path id="SVGRxkCibVl" class="ez0vm-byg"/><use href="#SVGRxkCibVl" transform="matrix(-1 0 0 1 32.34 0)"/><path fill="url(#SVGy3gxjvpP)" class="ljx04zd9j"/><path fill="url(#SVGx89NmcXN)" class="w35d4l4ii"/><path class="be9jgibml"/><path fill="url(#SVGTLLqxbEL)" class="zjd9ajbnm"/><path class="sdhbb3-yf"/><path fill="url(#SVGDBdxIbcx)" class="ui6g4s49h"/><path class="a2in40bhk"/><path fill="url(#SVGoe5EPenD)" class="w87hhobqr"/><path id="SVGYbplScDP" fill="url(#SVG9unmteEQ)" class="y7l48gbns"/><use href="#SVGYbplScDP" transform="matrix(-1 0 0 1 32.44 0)"/></g>`,
		"fallback": "vscode-icons:file-type-vanilla-extract",
	});
}

export default Component;
