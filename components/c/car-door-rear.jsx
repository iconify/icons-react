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
		"content": `<style>.ztr9gcc_v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 11L3 14.5C3 14.7761 3.2239 15 3.5 15C6.5376 15 9 17.4624 9 20.5C9 20.7761 9.2239 21 9.5 21L19 21C20.1046 21 21 20.1046 21 19L21 5C21 3.8954 20.1046 3 19 3L14.4 3C13.8 3 13.2 3.27 12.82 3.74L3 11ZM3 11L21 11M11.5 15L14.5 15");
}
</style><path class="ztr9gcc_v"/>`,
		"fallback": "keyline-icons:car-door-rear",
	});
}

export default Component;
