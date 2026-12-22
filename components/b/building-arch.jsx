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
		"content": `<style>.g93j3acye {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21h18M4 21V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14M8 21v-6a4 4 0 1 1 8 0v6");
}
</style><path class="g93j3acye"/>`,
		"fallback": "coolicons:building-arch",
	});
}

export default Component;
