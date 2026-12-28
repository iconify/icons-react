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
		"content": `<style>.myr0p6bwc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.3184 20.5112L2.0341 3.9139C1.8602 3.3677 2.3816 2.8558 2.9268 3.0373L19.5197 8.5617C20.1361 8.7669 20.1671 9.6243 19.5672 9.8732L12.4774 12.8146C12.3157 12.8817 12.1848 13.0065 12.1107 13.1647L8.6254 20.596C8.3541 21.174 7.5121 21.1195 7.3184 20.5112ZM19 15L19 21M16 18L22 18");
}
</style><path class="myr0p6bwc"/>`,
		"fallback": "keyline-icons:cursor-plus",
	});
}

export default Component;
