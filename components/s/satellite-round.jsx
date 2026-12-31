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
		"content": `<style>.sq1x04wdz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10.25 13.75l.336.336a2 2 0 0 0 2.828 0l.672-.672a2 2 0 0 0 0-2.828l-.672-.672a2 2 0 0 0-2.828 0l-.672.672a2 2 0 0 0 0 2.828zM18 19l1.94-1.94a1.5 1.5 0 0 0 0-2.12l-.38-.38a1.5 1.5 0 0 0-2.12 0l-2.88 2.88a1.5 1.5 0 0 0 0 2.12l.38.38a1.5 1.5 0 0 0 2.12 0zM8 8l1.44-1.44a1.5 1.5 0 0 0 0-2.12l-.38-.38a1.5 1.5 0 0 0-2.12 0L4.06 6.94a1.5 1.5 0 0 0 0 2.12l.38.38a1.5 1.5 0 0 0 2.12 0zm5.75 5.75L16 16m-5.75-5.75L8 8m2.25 5.75L8.5 15.5M10 21a7 7 0 0 1-7-7");
}
</style><path class="sq1x04wdz"/>`,
		"fallback": "coolicons:satellite-round",
	});
}

export default Component;
