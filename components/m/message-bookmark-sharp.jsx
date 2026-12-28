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
		"content": `<style>.q90ra550r {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.3485 15.422L20.0515 15.7446C18.2253 17.7133 15.2916 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624L5 21L4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.8559 5.9235 3.4456 11 3.0401C11.3323 3.0134 11.666 3 12 3M15 3L22 3L22 11.75L18.5 10.1848L15 11.75Z");
}
</style><path class="q90ra550r"/>`,
		"fallback": "keyline-icons:message-bookmark-sharp",
	});
}

export default Component;
