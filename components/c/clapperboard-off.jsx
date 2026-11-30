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
		"content": `<style>.l11tsubrk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.6569 3L18 3C19.6569 3 21 4.3431 21 6L21 15.3431M20.1213 20.1213C19.5785 20.6642 18.8285 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 5.1715 3.3358 4.4215 3.8787 3.8787M13.6569 8L21 8M15.5 8L17.5 3M2 2L22 22");
}
</style><path class="l11tsubrk"/>`,
		"fallback": "keyline-icons:clapperboard-off",
	});
}

export default Component;
