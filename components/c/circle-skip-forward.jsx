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
		"content": `<style>.cw6c9ccfn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m6.707-2.707l2 2a1 1 0 0 1 0 1.414l-2 2C9.077 15.337 8 14.891 8 14v-4c0-.89 1.077-1.337 1.707-.707M16 9v6");
}
</style><path class="cw6c9ccfn"/>`,
		"fallback": "coolicons:circle-skip-forward",
	});
}

export default Component;
