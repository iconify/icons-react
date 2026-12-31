import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.xppce8yct {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7.5 5.3c1.45-.483 2.967-.8 4.5-.8s3.05.317 4.5.8c1.495.399 2.499 1 2.5 2.7v2c.002 1.32 1.998 1.68 2 3v2.5c-.5 2.8-3.5 4-7 4h-4c-3.5 0-6.5-1.2-7-4V13c.002-1.32 1.998-1.68 2-3V8c.001-1.7 1.005-2.301 2.5-2.7");
}

.zj2zmyack {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10V8c0-1.7 1-2.3 2.5-2.7c1.5-.5 3-.8 4.5-.8s3 .3 4.5.8C18 5.7 19 6.3 19 8v2m-7-5.5V10m-7 0c0 1.7 1.4 2 3.5 2s3.5-.3 3.5-2m0 0c0 1.7 1.4 2 3.5 2s3.5-.3 3.5-2m-9 5v1.5m4-1.5v1.5M5 10c0 1.3-2 1.7-2 3v2.5c.5 2.8 3.5 4 7 4h4c3.5 0 6.5-1.2 7-4V13c0-1.3-2-1.7-2-3");
}
</style><g class="ft5dv1b6b"><path class="xppce8yct"/><path class="zj2zmyack"/></g>`,
		"fallback": "coolicons:github-copilot-duotone-round",
	});
}

export default Component;
