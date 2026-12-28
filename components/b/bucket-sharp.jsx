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
		"content": `<style>.jtl50xbfr {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2C16.9706 2 21 3.3431 21 5C21 6.6569 16.9706 8 12 8C7.0294 8 3 6.6569 3 5C3 3.3431 7.0294 2 12 2ZM3 5L5.2 22L18.8 22L21 5M1.8483 8.7572L2 9C3.7117 11.7392 6.1286 13.9262 8.5999 16L15.4001 16C17.8714 13.9262 20.2883 11.7392 22 9L22.1517 8.7572");
}
</style><path class="jtl50xbfr"/>`,
		"fallback": "keyline-icons:bucket-sharp",
	});
}

export default Component;
