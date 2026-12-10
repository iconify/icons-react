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
		"content": `<style>.x08ipcinz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M17 7C19.7614 7 22 9.2386 22 12C22 14.7614 19.7614 17 17 17C14.2386 17 12 14.7614 12 12C12 9.2386 14.2386 7 17 7ZM2 12L8 12M4.5 7L9.5 7M4.5 17L9.5 17");
}
</style><path class="x08ipcinz"/>`,
		"fallback": "keyline-icons:circle-speed-lines",
	});
}

export default Component;
