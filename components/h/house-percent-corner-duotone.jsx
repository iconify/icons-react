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
		"content": `<style>.depef9uqq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11 21H6a2 2 0 0 1-2-2v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506V11h-5a4 4 0 0 0-4 4Z");
}

.ft5dv1b6b {
  fill: none;
}

.sndsy-t_k {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506V11m1 4l-6 6m0-6h.01M21 21h-.01");
}
</style><g class="ft5dv1b6b"><path class="depef9uqq"/><path class="sndsy-t_k"/></g>`,
		"fallback": "coolicons:house-percent-corner-duotone",
	});
}

export default Component;
