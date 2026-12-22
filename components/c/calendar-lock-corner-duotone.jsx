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
		"content": `<style>.aho8fh84h {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 7v2l-1 .014l-3.276 1.427a5.9 5.9 0 0 0-2.092 1.437a5.9 5.9 0 0 0-1.486 2.775a1 1 0 0 1-.17.369A4.97 4.97 0 0 0 11 18v2c-.002.335.03.672.095 1H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2");
}

.ft5dv1b6b {
  fill: none;
}

.gl2h1fbbd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2M4 9h16M8 3v2m8-2v2m-1 13a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1Zm1-1v-1a2 2 0 1 1 4 0v1");
}
</style><g class="ft5dv1b6b"><path class="aho8fh84h"/><path class="gl2h1fbbd"/></g>`,
		"fallback": "coolicons:calendar-lock-corner-duotone",
	});
}

export default Component;
