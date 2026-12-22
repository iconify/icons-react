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
		"content": `<style>.drylnq6bn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 12v4c0 1.105-1.791 2-4 2s-4-.895-4-2v-4l-4-2l7.106-3.553a2 2 0 0 1 1.788 0L20 10Zm-4 2l.891-.445a2 2 0 0 1-1.782 0Z");
}

.ft5dv1b6b {
  fill: none;
}

.kmul_qw4u {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m20 10l-7.106 3.553a2 2 0 0 1-1.788 0L4 10l7.106-3.553a2 2 0 0 1 1.788 0zM8 12v4c0 1.105 1.79 2 4 2s4-.895 4-2v-4m4-2v5");
}
</style><g class="ft5dv1b6b"><path class="drylnq6bn"/><path class="kmul_qw4u"/></g>`,
		"fallback": "coolicons:graduation-cap-duotone-round",
	});
}

export default Component;
