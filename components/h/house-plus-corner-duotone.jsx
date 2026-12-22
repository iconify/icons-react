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
		"content": `<style>.e6amu6bbe {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 10.908c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506v.219h-.975a4.004 4.004 0 0 0-4.791 2.508a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21H6a2 2 0 0 1-2-2Z");
}

.ft5dv1b6b {
  fill: none;
}

.j2ql1dbzz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506v.219M15 18h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="e6amu6bbe"/><path class="j2ql1dbzz"/></g>`,
		"fallback": "coolicons:house-plus-corner-duotone",
	});
}

export default Component;
