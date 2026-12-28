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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o0k_4bcpr {
  d: path("M15 3L22 3L22 11.75L18.5 10.1848L15 11.75Z");
}

.t6kpgtiel {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.0282 16.0478C19.0056 18.419 15.6468 20 12 20C11.2503 20 10.4661 19.9328 9.7234 19.8057L5.4389 21.8985C4.8104 22.2055 4.0689 21.7889 4.0043 21.0924L3.6081 16.825C1.9807 15.2413 1 13.081 1 11C1 6.1011 6.1264 2 12 2L12 14.7446L19.6128 14.7447Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="t6kpgtiel"/><path class="o0k_4bcpr"/></g>`,
		"fallback": "keyline-icons:message-bookmark-sharp-duotone",
	});
}

export default Component;
