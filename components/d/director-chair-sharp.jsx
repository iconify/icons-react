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
		"content": `<style>.e365dxb1b {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 14L5 3L19 3L19 14M5 7L19 7M2 13L22 13M6 13L18.252 21.168M18 13L5.748 21.168");
}
</style><path class="e365dxb1b"/>`,
		"fallback": "keyline-icons:director-chair-sharp",
	});
}

export default Component;
