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

.suerlpbog {
  d: path("M19.707 8.293A1 1 0 0 1 19 10h-4a3 3 0 0 1-3-3V3a1 1 0 0 1 1.698-.716l.009.008v.001ZM14 7a1 1 0 0 0 1 1h1.586L14 5.414Zm7 9.764A3 3 0 0 1 19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0ZM19 16a1 1 0 0 0-2 0Z");
}

.z58e43bgh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293c.398.398.338 1.006.135 1.486A2 2 0 0 1 18 11a4.99 4.99 0 0 0-4.449 2.705a5 5 0 0 0-.553 2.019a1 1 0 0 1-.165.495a5.02 5.02 0 0 0-.553 4.448A1 1 0 0 1 11.337 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="z58e43bgh"/><path class="suerlpbog"/></g>`,
		"fallback": "coolicons:file-lock-corner-bulk-round",
	});
}

export default Component;
