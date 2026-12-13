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
		"content": `<style>.d5p38t2zw {
  fill: var(--svg-color--e23d14, #e23d14);
}

.esu35dzep {
  rx: 5px;
  ry: 24px;
}

.jv8mnzb7g {
  fill: var(--svg-color--ffe6e4, #ffe6e4);
}

.ky2gngbcm {
  fill: var(--svg-color--fff, #fff);
  d: path("M56 .8c1.03-.03 1.56 1.1.94 1.83L46.5 15.16a2.26 2.26 0 0 0 1.74 3.7h10.1c.96.01 1.48 1.13.87 1.87L39 44.98c-.45.54-1.3.54-1.74 0l-20.2-24.25a1.13 1.13 0 0 1 .86-1.86h10.1a2.26 2.26 0 0 0 1.74-3.7L19.32 2.63a1.13 1.13 0 0 1 .86-1.86z");
}

.p7xnt1bhh {
  rx: 3.7px;
  ry: 22px;
}

.r52wuw11l {
  rx: 4px;
  ry: 22px;
}

.t5bscta4b {
  fill: var(--svg-color--ff4100, #ff4100);
  d: path("M0 0h59v46H0z");
}

.v1gmw1efz {
  fill: var(--svg-color--08060e, #08060e);
  d: path("M3.72 6.8C.1 11.98.08 20 3.72 25.2h2.45c-3.64-5.2-3.62-13.22 0-18.4z");
}

.xjs2mjbkx {
  fill: var(--svg-color--ff00b3, #ff00b3);
}
</style><defs><ellipse id="SVGB1B0cc2K" transform="rotate(30.3)" class="esu35dzep"/><ellipse id="SVGxuLCee8y" transform="rotate(-36.1)" class="r52wuw11l"/><ellipse id="SVG6KNWBeri" transform="rotate(36.1)" class="p7xnt1bhh"/><ellipse id="SVGynTOaemt" transform="rotate(-41)" class="esu35dzep"/><ellipse id="SVGBzxhgAbC" transform="rotate(-35.9)" class="esu35dzep"/><filter id="SVGJNgLYdgK" width="4" height="4" x="-2" y="-2" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="3.45"/></filter></defs><g transform="translate(1.09 1.09)scale(.932)"><mask id="SVGCcloddFF"><path class="ky2gngbcm"/></mask><g mask="url(#SVGCcloddFF)" transform="translate(1 6.8)scale(.393)"><path class="t5bscta4b"/><g class="jv8mnzb7g"><use x="60" y="1" filter="url(#SVGJNgLYdgK)" href="#SVGB1B0cc2K"/><use x="58.7" y="24" filter="url(#SVGJNgLYdgK)" href="#SVGB1B0cc2K"/></g><g class="xjs2mjbkx"><use x="17" y="1" filter="url(#SVGJNgLYdgK)" href="#SVGxuLCee8y"/><use x="23" y="34" filter="url(#SVGJNgLYdgK)" href="#SVGxuLCee8y"/><use x="59" y="1" filter="url(#SVGJNgLYdgK)" href="#SVG6KNWBeri"/><use x="52" y="34" filter="url(#SVGJNgLYdgK)" href="#SVG6KNWBeri"/><use x="55" y="1.4" filter="url(#SVGJNgLYdgK)" href="#SVG6KNWBeri"/><use x="49.6" y="34" filter="url(#SVGJNgLYdgK)" href="#SVG6KNWBeri"/></g><g class="d5p38t2zw"><use x="20" y="3" filter="url(#SVGJNgLYdgK)" href="#SVGynTOaemt"/><use x="23" y="28" filter="url(#SVGJNgLYdgK)" href="#SVGBzxhgAbC"/></g></g><path id="SVGId6DDbiM" class="v1gmw1efz"/><use href="#SVGId6DDbiM" transform="matrix(-1 0 0 1 32 0)"/></g>`,
		"fallback": "vscode-icons:file-type-light-rolldown",
	});
}

export default Component;
