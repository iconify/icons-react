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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.rh8lt5tev {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.051 11.684l2-6C4.685 3.785 6.057 3 8 3h8c1.943 0 3.315.785 3.949 2.684l2 6A1 1 0 0 1 22 12v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5v-4a1 1 0 0 1 .051-.316");
}

.u-bembcnd {
  d: path("M6 11c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 11h3a1 1 0 0 1 0 2h-3c-.749 0-1.737.152-2.293.707c-.459.459-1.038.777-1.651.982c-.661.22-1.36.311-2.056.311c-1.317 0-2.748-.335-3.707-1.293C7.737 13.152 6.749 13 6 13H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="rh8lt5tev"/><path class="u-bembcnd"/></g>`,
		"fallback": "coolicons:inbox-bulk-round",
	});
}

export default Component;
