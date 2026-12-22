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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sqck0jbpq {
  d: path("M11.291 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2.071M4 9h16M8 3v2m8-2v2");
}

.xjoen_btq {
  stroke-opacity: 0.4;
  d: path("M15 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}
</style><g class="nrj6p8qat"><path class="xjoen_btq"/><path class="sqck0jbpq"/></g>`,
		"fallback": "coolicons:calendar-dot-corner-duocolor-round",
	});
}

export default Component;
