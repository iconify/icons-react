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
		"content": `<style>.e8tx7gb8f {
  stroke-opacity: 0.4;
  d: path("M13 16V8l4 4l4-4v8");
}

.ef1_6_uae {
  d: path("M3 8h6M6 8v8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="e8tx7gb8f"/><path class="ef1_6_uae"/></g>`,
		"fallback": "coolicons:trademark-duocolor-sharp",
	});
}

export default Component;
