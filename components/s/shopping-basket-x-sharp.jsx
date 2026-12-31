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
		"content": `<style>.o2lx8xney {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 21L5 21L2.0001 10L21.9999 10L21.5262 11.7369M9 10L10 3L16 3L15 10M15.7071 14.7071L22.2929 21.2929M22.2929 14.7071L15.7071 21.2929");
}
</style><path class="o2lx8xney"/>`,
		"fallback": "keyline-icons:shopping-basket-x-sharp",
	});
}

export default Component;
