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

.ot8sum4-t {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 19v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506v.218h-.981A4.022 4.022 0 0 0 14 15v6H6a2 2 0 0 1-2-2");
}

.r1w_3ybfp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506v.218M18 15v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="ot8sum4-t"/><path class="r1w_3ybfp"/></g>`,
		"fallback": "coolicons:house-warning-corner-duotone",
	});
}

export default Component;
