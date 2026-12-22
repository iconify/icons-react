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
		"content": `<style>.d4mo105zo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M4 19v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506V12h-3.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H6a2 2 0 0 1-2-2");
}

.ft5dv1b6b {
  fill: none;
}

.x-24ojr3x {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21zH6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506V12m-4 4l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="d4mo105zo"/><path class="x-24ojr3x"/></g>`,
		"fallback": "coolicons:house-close-corner-duotone",
	});
}

export default Component;
