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
		"content": `<style>.b66rk2b0h {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506V13m-5 4h6");
}

.ft5dv1b6b {
  fill: none;
}

.vu-7vxbel {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 19v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506V13h-5a3.998 3.998 0 0 0-2.645 7v1H6a2 2 0 0 1-2-2");
}
</style><g class="ft5dv1b6b"><path class="vu-7vxbel"/><path class="b66rk2b0h"/></g>`,
		"fallback": "coolicons:house-minus-corner-duotone",
	});
}

export default Component;
