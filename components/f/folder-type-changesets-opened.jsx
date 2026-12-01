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
		"content": `<style>.f2cfvv8ub {
  fill: var(--svg-color--08c, #08c);
  d: path("M19.31 19.24a7.8 7.8 0 0 1 0 6.16a7.8 7.8 0 0 1 0-6.16");
}

.i9apxsjyq {
  stop-color: var(--svg-color--0089d6, #0089d6);
}

.k2_l2abgf {
  stop-color: var(--svg-color--001b33, #001b33);
}

.km3h3xy4n {
  d: path("M18.68 22.32a7.85 7.85 0 0 1 7.85-7.85h3.93a7.86 7.86 0 0 1-7.85 7.85Z");
}

.qvbnq3siz {
  fill: var(--svg-color--7db4d3, #7db4d3);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.re8m5q0qp {
  d: path("M19.94 22.32a7.85 7.85 0 0 1-7.85 7.85h-1.57a7.84 7.84 0 0 1 7.85-7.85Z");
}

.vytknsoqq {
  d: path("M18.68 22.32a7.86 7.86 0 0 0 7.85 7.85h1.57a7.84 7.84 0 0 0-7.85-7.85Z");
}

.wp5374bcg {
  stop-color: var(--svg-color--006dcc, #006dcc);
}

.wxene7n8h {
  fill: var(--svg-color--7db4d3, #7db4d3);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.wzyggbjlx {
  d: path("M19.94 22.32a7.84 7.84 0 0 0-7.85-7.85H8.16A7.86 7.86 0 0 0 16 22.32Z");
}

.zbk47lqvs {
  stop-color: var(--svg-color--6cf, #6cf);
}
</style><path class="qvbnq3siz"/><path class="wxene7n8h"/><g transform="translate(-.6 -.29)"><defs><linearGradient id="SVGhxp1PdXw" x1="303.46" x2="291.69" y1="-401.7" y2="-386" gradientTransform="matrix(1 0 0 -1 -281.64 -372.94)" gradientUnits="userSpaceOnUse"><stop offset="0" class="k2_l2abgf"/><stop offset="1" class="wp5374bcg"/></linearGradient><linearGradient id="SVGNF68JcOv" x1="300.45" x2="288.67" y1="-403.96" y2="-388.26" href="#SVGhxp1PdXw"/><linearGradient id="SVGvburXdML" x1="298.46" x2="310.24" y1="-401.67" y2="-385.97" gradientTransform="matrix(1 0 0 -1 -281.64 -372.94)" gradientUnits="userSpaceOnUse"><stop offset="0" class="i9apxsjyq"/><stop offset="1" class="zbk47lqvs"/></linearGradient><linearGradient id="SVGFwtjlePY" x1="301.47" x2="313.25" y1="-403.93" y2="-388.23" href="#SVGvburXdML"/></defs><path fill="url(#SVGhxp1PdXw)" class="wzyggbjlx"/><path fill="url(#SVGNF68JcOv)" class="re8m5q0qp"/><path fill="url(#SVGvburXdML)" class="km3h3xy4n"/><path fill="url(#SVGFwtjlePY)" class="vytknsoqq"/><path class="f2cfvv8ub"/></g>`,
		"fallback": "vscode-icons:folder-type-changesets-opened",
	});
}

export default Component;
