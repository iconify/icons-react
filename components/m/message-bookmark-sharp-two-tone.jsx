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
		"content": `<style>.g3bo9ac7m {
  d: path("M20.3485 15.422L20.0515 15.7446C18.2253 17.7133 15.2916 19 12 19C11.1845 19 10.3721 18.9202 9.5808 18.7624L5 21L4.5686 16.353C2.915 14.8839 2 12.9769 2 11C2 6.8559 5.9235 3.4456 11 3.0401C11.3323 3.0134 11.666 3 12 3M15 3L22 3L22 11.75L18.5 10.1848L15 11.75Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t6kpgtiel {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.0282 16.0478C19.0056 18.419 15.6468 20 12 20C11.2503 20 10.4661 19.9328 9.7234 19.8057L5.4389 21.8985C4.8104 22.2055 4.0689 21.7889 4.0043 21.0924L3.6081 16.825C1.9807 15.2413 1 13.081 1 11C1 6.1011 6.1264 2 12 2L12 14.7446L19.6128 14.7447Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="t6kpgtiel"/><path class="g3bo9ac7m"/></g>`,
		"fallback": "keyline-icons:message-bookmark-sharp-two-tone",
	});
}

export default Component;
