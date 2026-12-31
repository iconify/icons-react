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
		"content": `<style>.tis_je_5s {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M22 10L22 4L2 4L2 20L13 20M1 9L23 9M19 14L19 20M16 17L19 20L22 17");
}
</style><path class="tis_je_5s"/>`,
		"fallback": "keyline-icons:credit-card-arrow-down-sharp",
	});
}

export default Component;
