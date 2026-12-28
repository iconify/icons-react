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
		"content": `<style>.i_whc380q {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3L17 5.382L17 10.75L22 13.25L22 18.618L17 21L12 18.618L7 21L2 18.618L2 13.25L7 10.75L7 5.382L12 3ZM7 5.382L12 7.882L17 5.382M12 7.882L12 18.618M7 10.75L12 13.25L17 10.75M2 13.25L7 15.75L12 13.25L17 15.75L22 13.25M7 15.75L7 21M17 15.75L17 21");
}
</style><path class="i_whc380q"/>`,
		"fallback": "keyline-icons:boxes-sharp",
	});
}

export default Component;
