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

.l75ajvbsn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20.217 6.826a1 1 0 0 1 .783.976v8.396a1 1 0 0 1-.783.976L3.976 20.783A.803.803 0 0 1 3 20V4a.803.803 0 0 1 .976-.783Z");
}

.ymvww83ks {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 5l8.217 1.826a1 1 0 0 1 .783.976v8.396a1 1 0 0 1-.783.976l-16.24 3.61A.802.802 0 0 1 3 20V4c0-.513.475-.894.976-.783z");
}
</style><g class="ft5dv1b6b"><path class="l75ajvbsn"/><path class="ymvww83ks"/></g>`,
		"fallback": "coolicons:trapezoid-duotone",
	});
}

export default Component;
