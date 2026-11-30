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
		"content": `<style>.ldapjfk9m {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2.7071 6.2929L6 3L9.2929 6.2929M6 3L6 18L12 18M21.2929 17.7071L18 21L14.7071 17.7071M18 21L18 6L12 6");
}
</style><path class="ldapjfk9m"/>`,
		"fallback": "keyline-icons:repeat-2-sharp-fill",
	});
}

export default Component;
