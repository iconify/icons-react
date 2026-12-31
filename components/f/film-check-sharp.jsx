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
		"content": `<style>.ocz2v8ppy {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 13L20 13L20 22L2 22L2 4L10 4M7 4L7 22M15 13L15 22M2 8.5L7 8.5M2 17.5L7 17.5M15 17.5L20 17.5M15.7071 3.7071L18 6L22.2929 1.7071");
}
</style><path class="ocz2v8ppy"/>`,
		"fallback": "keyline-icons:film-check-sharp",
	});
}

export default Component;
