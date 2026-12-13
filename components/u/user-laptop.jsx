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
		"content": `<style>.hmyc7jbzy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 3C10.6569 3 12 4.3431 12 6C12 7.6569 10.6569 9 9 9C7.3431 9 6 7.6569 6 6C6 4.3431 7.3431 3 9 3ZM4 21L3 21C2.4477 21 2 20.5523 2 20L2 19C2 15.6863 4.6863 13 8 13L9 13M8 21L11 21M11 21L13.5133 14.2978C13.8061 13.5171 14.5523 13 15.386 13L19.9978 13C21.3942 13 22.3608 14.3947 21.8705 15.7022L20.3705 19.7022C20.0777 20.4829 19.3315 21 18.4978 21L11 21Z");
}
</style><path class="hmyc7jbzy"/>`,
		"fallback": "keyline-icons:user-laptop",
	});
}

export default Component;
