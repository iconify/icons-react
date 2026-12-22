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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.myypt7bal {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 17H7l-4 4V3h18v8.63m-3 5.12c-.75-1.5-3-1.5-3 0s3 3 3 3s3-1.5 3-3s-2.25-1.5-3 0");
}

.wvsewllnc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16.219 11.62c-3.003.006-5.357 2.35-5.219 5.38H7l-4 4V3h18v8.755c-.4-.09-.809-.136-1.219-.135ZM18 19.75s-3-1.5-3-3s2.25-1.5 3 0c.75-1.5 3-1.5 3 0s-3 3-3 3");
}
</style><g class="ft5dv1b6b"><path class="wvsewllnc"/><path class="myypt7bal"/></g>`,
		"fallback": "coolicons:chat-heart-corner-duotone-sharp",
	});
}

export default Component;
