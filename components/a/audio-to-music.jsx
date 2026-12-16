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
		"content": `<style>.y9smcz9yo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 3.5L2 5.5M6 2L6 7M10 3.5L10 5.5M14 5L19 5C20.6569 5 22 6.3431 22 8L22 19C22 20.6569 20.6569 22 19 22L8 22C6.3431 22 5 20.6569 5 19L5 11M12 14C13.1046 14 14 14.8954 14 16C14 17.1046 13.1046 18 12 18C10.8954 18 10 17.1046 10 16C10 14.8954 10.8954 14 12 14ZM14 16L14 9L17 11.25");
}
</style><path class="y9smcz9yo"/>`,
		"fallback": "keyline-icons:audio-to-music",
	});
}

export default Component;
