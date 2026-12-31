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
		"content": `<style>.c7tugk9zx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10.25 13.75l.336.336a2 2 0 0 0 2.828 0l.672-.672a2 2 0 0 0 0-2.828l-.672-.672a2 2 0 0 0-2.828 0l-.672.672a2 2 0 0 0 0 2.828zM18 19l1.94-1.94a1.5 1.5 0 0 0 0-2.12l-.38-.38a1.5 1.5 0 0 0-2.12 0l-2.88 2.88a1.5 1.5 0 0 0 0 2.12l.38.38a1.5 1.5 0 0 0 2.12 0zM8 8l1.44-1.44a1.5 1.5 0 0 0 0-2.12l-.38-.38a1.5 1.5 0 0 0-2.12 0L4.06 6.94a1.5 1.5 0 0 0 0 2.12l.38.38a1.5 1.5 0 0 0 2.12 0zm5.75 5.75L16 16m-5.75-5.75L8 8m2.25 5.75L8.5 15.5M10 21a7 7 0 0 1-7-7");
}

.ft5dv1b6b {
  fill: none;
}

.rf3tvi3wq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 8L6.561 9.439a1.5 1.5 0 0 1-2.122 0l-.378-.378a1.5 1.5 0 0 1 0-2.122l2.878-2.878a1.5 1.5 0 0 1 2.122 0l.378.378a1.5 1.5 0 0 1 0 2.122Zm1.914 5.414a2 2 0 0 1 0-2.828l.672-.672a2 2 0 0 1 2.828 0l.672.672a2 2 0 0 1 0 2.828l-.672.672a2 2 0 0 1-2.828 0Zm7.147 6.525a1.5 1.5 0 0 1-2.122 0l-.378-.378a1.5 1.5 0 0 1 0-2.122l2.878-2.878a1.5 1.5 0 0 1 2.122 0l.378.378a1.5 1.5 0 0 1 0 2.122Z");
}
</style><g class="ft5dv1b6b"><path class="rf3tvi3wq"/><path class="c7tugk9zx"/></g>`,
		"fallback": "coolicons:satellite-duotone-round",
	});
}

export default Component;
