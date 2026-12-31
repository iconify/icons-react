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
		"content": `<style>.xq_-lub9o {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M22 10L22 4L2 4L2 20L13 20M1 9L23 9M19 20L19 14M16 17L19 14L22 17");
}
</style><path class="xq_-lub9o"/>`,
		"fallback": "keyline-icons:credit-card-arrow-up-sharp",
	});
}

export default Component;
