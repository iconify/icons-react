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
		"content": `<style>.aw-t_bg-j {
  stop-color: var(--svg-color--387eb8, #387eb8);
}

.h2odc0bvt {
  stop-color: var(--svg-color--ffe052, #ffe052);
}

.jxpbwgawm {
  stop-color: var(--svg-color--ffc331, #ffc331);
}

.nb3nx9bjh {
  d: path("M21.06 31c5.07 0 4.75-2.21 4.75-2.21V26.5H21v-.72h6.76S31 26.14 31 21s-2.87-4.97-2.87-4.97h-1.67v2.39a2.7 2.7 0 0 1-2.79 2.88h-4.83a2.6 2.6 0 0 0-2.7 2.63v4.4S15.74 31 21.03 31zm2.67-1.54a.87.87 0 1 1 .84-.9v.02a.87.87 0 0 1-.87.88z");
}

.si0oapb0c {
  fill: var(--svg-color--84ce7c, #84ce7c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.si94xubaz {
  fill: var(--svg-color--84ce7c, #84ce7c);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.yqop0hbga {
  d: path("M20.92 11c-5.07 0-4.75 2.22-4.75 2.22v2.29h4.82v.72h-6.74S11 15.83 11 21s2.87 4.97 2.87 4.97h1.65v-2.41a2.7 2.7 0 0 1 2.79-2.89h4.83a2.6 2.6 0 0 0 2.7-2.62v-4.38s.4-2.67-4.9-2.67Zm-2.67 1.55a.87.87 0 1 1-.84.89v-.01a.87.87 0 0 1 .86-.88Z");
}

.z8bgr0bko {
  stop-color: var(--svg-color--366994, #366994);
}
</style><defs><linearGradient id="SVGoq36mb8u" x1="-132.23" x2="-132.18" y1="235.87" y2="235.82" gradientTransform="matrix(189.38 0 0 -189.81 25054.68 44783.9)" gradientUnits="userSpaceOnUse"><stop offset="0" class="aw-t_bg-j"/><stop offset="1" class="z8bgr0bko"/></linearGradient><linearGradient id="SVGB1dvRbjI" x1="-132.55" x2="-132.49" y1="236.18" y2="236.13" gradientTransform="matrix(189.38 0 0 -189.81 25120.68 44848.15)" gradientUnits="userSpaceOnUse"><stop offset="0" class="h2odc0bvt"/><stop offset="1" class="jxpbwgawm"/></linearGradient></defs><path class="si0oapb0c"/><path class="si94xubaz"/><path fill="url(#SVGoq36mb8u)" transform="translate(-1.1 -1.1)" class="yqop0hbga"/><path fill="url(#SVGB1dvRbjI)" transform="translate(-1.1 -1.1)" class="nb3nx9bjh"/>`,
		"fallback": "vscode-icons:folder-type-python-opened",
	});
}

export default Component;
