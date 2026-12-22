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
		"content": `<style>.d0hm9qb-w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.083 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v.02M4 9h16M8 3v2m8-2v2m-1 14a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-2-2m1-2v-1a2 2 0 1 1 4 0v1");
}

.ft5dv1b6b {
  fill: none;
}

.tph5x8zyg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 9v.02l-1 .005l-3.267 1.414l-.008.003a7 7 0 0 0-.26.114l-.007.003l-.006.003a6 6 0 0 0-3.43 4.871a1.1 1.1 0 0 1-.143.429a6 6 0 0 0-.796 4.175V21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="tph5x8zyg"/><path class="d0hm9qb-w"/></g>`,
		"fallback": "coolicons:calendar-lock-corner-duotone-round",
	});
}

export default Component;
