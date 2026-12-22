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

.pfin9oxwd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.471 21H4V5h16v6.245M4 9h16M8 3v2m8-2v2m4 15a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.yf9ucjfpo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.245h-.956a6.83 6.83 0 0 0-7.573 8.777V21H4V5h16Z");
}
</style><g class="ft5dv1b6b"><path class="yf9ucjfpo"/><path class="pfin9oxwd"/></g>`,
		"fallback": "coolicons:calendar-search-corner-duotone-sharp",
	});
}

export default Component;
