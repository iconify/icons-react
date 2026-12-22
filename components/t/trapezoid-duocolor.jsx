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
		"content": `<style>.rg2dx-bnw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 5l8.217 1.826a1 1 0 0 1 .783.976v8.396a1 1 0 0 1-.783.976l-16.24 3.61A.802.802 0 0 1 3 20V4c0-.513.475-.894.976-.783z");
}
</style><path class="rg2dx-bnw"/>`,
		"fallback": "coolicons:trapezoid-duocolor",
	});
}

export default Component;
