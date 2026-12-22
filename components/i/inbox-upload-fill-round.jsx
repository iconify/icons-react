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
		"content": `<style>.r2fyc8nif {
  fill: currentColor;
  d: path("M11 5.414L9.707 6.707a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414L13 5.414V11a1 1 0 0 1-2 0Zm7.051 1.902A.999.999 0 0 1 19.2 6.02c.35.072.636.325.749.664l1.999 5.999l.001.001A1 1 0 0 1 22 13v4a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5v-4a1 1 0 0 1 .051-.316l2-6a1.001 1.001 0 0 1 1.898.632L4.387 12H6c1.317 0 2.748.335 3.707 1.293c.556.555 1.544.707 2.293.707s1.737-.152 2.293-.707c.459-.459 1.038-.777 1.651-.982A6.5 6.5 0 0 1 18 12h1.613Z");
}
</style><path class="r2fyc8nif"/>`,
		"fallback": "coolicons:inbox-upload-fill-round",
	});
}

export default Component;
