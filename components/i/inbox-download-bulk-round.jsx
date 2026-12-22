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

.lhk72xh2c {
  d: path("m11.292 11.707l-2.999-3a.999.999 0 1 1 1.414-1.414L11 8.586V3a1 1 0 0 1 2 0v5.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0Zm10.656.976l.001.001A1 1 0 0 1 22 13v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5v-4a1 1 0 0 1 .051-.316l2-6a1.001 1.001 0 0 1 1.898.632L4.387 12H6c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 12h1.613l-1.562-4.684A.999.999 0 0 1 19.2 6.02c.35.072.636.325.749.664ZM20 14h-2c-.749 0-1.737.152-2.293.707c-.459.459-1.038.777-1.651.982c-.661.22-1.36.311-2.056.311c-1.317 0-2.748-.335-3.707-1.293C7.737 14.152 6.749 14 6 14H4v3a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3Z");
}

.m7r-cbb-c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 12c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 12h3a1 1 0 0 1 1 1v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5v-4a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="m7r-cbb-c"/><path class="lhk72xh2c"/></g>`,
		"fallback": "coolicons:inbox-download-bulk-round",
	});
}

export default Component;
