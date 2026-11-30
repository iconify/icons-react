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
		"content": `<style>.pi6gflb4n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 12C2 9.2386 4.2386 7 7 7C9.7614 7 12 9.2386 12 12C12 14.7614 9.7614 17 7 17C4.2386 17 2 14.7614 2 12ZM12 12L22 12");
}
</style><path class="pi6gflb4n"/>`,
		"fallback": "keyline-icons:line-dot-left-horizontal",
	});
}

export default Component;
