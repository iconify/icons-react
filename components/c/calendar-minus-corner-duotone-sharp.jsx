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

.l1956zd7m {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 13h-5a3.998 3.998 0 0 0-2.645 7v1H4V5h16Z");
}

.n0iw6bc7e {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H4V5h16v8M4 9h16M8 3v2m8-2v2m-1 12h6");
}
</style><g class="ft5dv1b6b"><path class="l1956zd7m"/><path class="n0iw6bc7e"/></g>`,
		"fallback": "coolicons:calendar-minus-corner-duotone-sharp",
	});
}

export default Component;
