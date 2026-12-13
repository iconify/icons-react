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
		"content": `<style>.b7io1_b4j {
  fill: var(--svg-color--ebebeb, #ebebeb);
  d: path("M20.6 21.4c-.37-.53-1.5-.04-4.64-.04c-3.13 0-4.27-.5-4.63.04c-.46.66 1.65 2.64 4.63 2.7c2.98-.06 5.1-2.05 4.64-2.7");
}

.g_axnurnj {
  stop-color: var(--svg-color--fce7e2, #fce7e2);
}

.ijb42dbuh {
  fill: none;
  stroke: var(--svg-color--bc2100, #bc2100);
  stroke-width: var(--svg-stroke-width--3-32px, 3.32px);
  d: path("M3.66 16a12.34 12.34 0 1 0 24.68 0a12.34 12.34 0 1 0-24.68 0M7 7l18 18");
}

.jlmtc9bgb {
  cx: 12.05px;
  cy: 16.55px;
  fill: var(--svg-color--e9e8e5, #e9e8e5);
  rx: 2.71px;
  ry: 3.34px;
}

.lnl-ymbiz {
  stop-color: var(--svg-color--e12700, #e12700);
}

.lo0cevbub {
  fill: var(--svg-color--543119, #543119);
  d: path("M28.38 23.74c0-1.59-.82-2.5-1.66-3.01c1.9 3.45-4.4 5.3-12.1 5.87c1.46.08 2.35.3 6.62.3c1.9 0 7.14.08 7.14-3.16m-22 3.17c.8 0 2.02-.1 3.32-.18c-2.3-.37-5-1.37-5.93-3.97c-.47 1.93.5 4.15 2.6 4.15zm17.84-11.5c1.1 3.22-.84 6.1-2.9 7.5c.87-.54 2.32-1.58 3.62-2.83c1.22-2.42.31-3.88-.73-4.69zm-1.66-.97c.62-1.8-.1-2.78-1-3.3c.7 4.5-2.8 5.7-9.4 8.6c.01 0 6.82-1.39 10.4-5.3m-12.67 5.3c-.72-.24-2.22.14-3.43-2.48a4.1 4.1 0 0 0 .3 2.57c1.5.15 3.1-.1 3.1-.1zm8.15-13.76c1.75 5.13-2.44 6.68-8.76 8.7c0 0 7.6-1.56 10.3-4.14c.49-1.8-.33-3.35-1.54-4.56M15.6 7.16s-2.7 2.9-2.26-1.89c-.39.78-1.14 1.84-1.14 2.54c0 .5.18.82.28 1.03c2.65-.25 3.12-1.68 3.12-1.68");
}

.ly5bp1-7y {
  stop-color: var(--svg-color--e22f09, #e22f09);
}

.skrlapb4r {
  fill: var(--svg-color--875430, #875430);
  d: path("M6.83 20c-1.45-3.08.84-5.32 2.45-5.32c-.93-3.35 1.02-5.55 3.02-5.55c.57 0-.11-.37-.11-1.32s1.36-2.53 1.36-3.2s-.74-1.04-.42-1.36s7.7 2.67 6.46 7.28c0 0 4.28.28 2.94 4c0 0 4.6 1.23 2.4 5.55c0 0 3.45.4 3.45 3.66s-5.25 3.17-7.13 3.17c-5.25 0-5.4-.34-7.74-.34s-5.5.34-7.13.34c-3.51 0-3.91-6.24.45-6.91");
}

.urte1bcpd {
  cx: 11.98px;
  cy: 16.65px;
  fill: var(--svg-color--0a0a0a, #0a0a0a);
  rx: 1.36px;
  ry: 2.15px;
}

.wp4-rbugf {
  fill: none;
  stroke-width: var(--svg-stroke-width--2-03px, 2.03px);
  d: path("M3.665 16a12.335 12.335 0 1 0 24.67 0a12.335 12.335 0 1 0-24.67 0M7.3 7.3l17.4 17.4");
}

.x2rzhbc8q {
  stop-color: var(--svg-color--e64827, #e64827);
}

.zj222pbid {
  stop-color: var(--svg-color--f0917c, #f0917c);
}
</style><path class="skrlapb4r"/><path class="lo0cevbub"/><g id="SVGoct9lc9x"><ellipse class="jlmtc9bgb"/><ellipse class="urte1bcpd"/></g><use x="8.17" href="#SVGoct9lc9x"/><path class="b7io1_b4j"/><path class="ijb42dbuh"/><linearGradient id="SVG0ba7NeCs" x1="16" x2="16" y1="3.54" y2="28.41" gradientUnits="userSpaceOnUse"><stop offset="0" class="g_axnurnj"/><stop offset=".13" class="zj222pbid"/><stop offset=".33" class="x2rzhbc8q"/><stop offset=".52" class="ly5bp1-7y"/><stop offset="1" class="lnl-ymbiz"/></linearGradient><path stroke="url(#SVG0ba7NeCs)" class="wp4-rbugf"/>`,
		"fallback": "vscode-icons:file-type-lintstagedrc",
	});
}

export default Component;
