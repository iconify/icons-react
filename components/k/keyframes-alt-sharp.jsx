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
		"content": `<style>.ig-z45b-z {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m8 10l2 2l-4 4l-4-4l4-4zm4-2l4 4l-4 4m6-8l4 4l-4 4");
}
</style><path class="ig-z45b-z"/>`,
		"fallback": "coolicons:keyframes-alt-sharp",
	});
}

export default Component;
