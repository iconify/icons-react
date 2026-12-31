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
		"content": `<style>.ar4edwkvw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 17V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6v-3a5 5 0 0 0-10 0");
}

.ft5dv1b6b {
  fill: none;
}

.mga0ohbtv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 20V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6M6 7h.01M8 9h.01M6 11h.01M8 15a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2");
}
</style><g class="ft5dv1b6b"><path class="ar4edwkvw"/><path class="mga0ohbtv"/></g>`,
		"fallback": "coolicons:folder-archive-duotone",
	});
}

export default Component;
