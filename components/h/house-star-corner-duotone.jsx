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
		"content": `<style>.e-qojgb2s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.8 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25c.434.38.683.929.683 1.506v.52M18 15.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}

.ft5dv1b6b {
  fill: none;
}

.ist50poxy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10.8 20.053V21H6a2 2 0 0 1-2-2v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l6 5.25c.434.379.683.93.683 1.506v.52h-.976a4 4 0 0 0-4.361 1.657a1 1 0 0 1-.599.42a4.01 4.01 0 0 0-2.911 5.015c.083.288.033.598-.137.845c-.14.202-.215.442-.216.688m8.1-2.953l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}
</style><g class="ft5dv1b6b"><path class="ist50poxy"/><path class="e-qojgb2s"/></g>`,
		"fallback": "coolicons:house-star-corner-duotone",
	});
}

export default Component;
