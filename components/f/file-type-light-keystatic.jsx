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
		"content": `<style>.fh45c6btm {
  stop-color: var(--svg-color--1b1b18, #1b1b18);
}

.ft5dv1b6b {
  fill: none;
}

.fxf-86f2r {
  fill: var(--svg-color--1b1b18, #1b1b18);
  d: path("M100 0L10 90l60 30zM60 160l90-90l-60-30z");
}

.idjx_g2tp {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h160v160H0z");
}

.u_6sxubwe {
  d: path("M90 40L10 90l60 30z");
}

.u548ucc4b {
  stop-color: var(--svg-color--c8c7c1, #c8c7c1);
}
</style><g clip-path="url(#SVG7Ay9tiIg)" transform="translate(2 2)scale(.175)" class="ft5dv1b6b"><path class="fxf-86f2r"/><path fill="url(#SVGxZbjKAcR)" class="u_6sxubwe"/></g><defs><linearGradient id="SVGxZbjKAcR" x1="10" x2="100" y1="90" y2="70" gradientUnits="userSpaceOnUse"><stop offset="0" class="u548ucc4b"/><stop offset="1" class="fh45c6btm"/></linearGradient><clipPath id="SVG7Ay9tiIg"><path class="idjx_g2tp"/></clipPath></defs>`,
		"fallback": "vscode-icons:file-type-light-keystatic",
	});
}

export default Component;
