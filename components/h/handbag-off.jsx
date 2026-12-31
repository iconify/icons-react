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
		"content": `<style>.kf4g61bap {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.519 3.8622C10.2009 3.3223 11.0628 3 12 3C14.2091 3 16 4.7909 16 7M12.6569 7L17 7C18.6569 7 20 8.3431 20 10L20 14.3431M19.5619 19.5619C19.0349 20.4243 18.0847 21 17 21L7 21C5.3431 21 4 19.6569 4 18L4 10C4 8.3431 5.3431 7 7 7M2 2L22 22");
}
</style><path class="kf4g61bap"/>`,
		"fallback": "keyline-icons:handbag-off",
	});
}

export default Component;
