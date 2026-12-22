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
		"content": `<style>.k82vd-iih {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21H4V5h16v4M4 9h16M8 3v2m8-2v2m-1 12h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><path class="k82vd-iih"/>`,
		"fallback": "coolicons:calendar-lock-corner-sharp",
	});
}

export default Component;
