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

.ws8417b0i {
  d: path("M11.083 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v.02M4 9h16M8 3v2m8-2v2");
}

.ykwse2b1c {
  stroke-opacity: 0.4;
  d: path("M15 19a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-2-2m1-2v-1a2 2 0 1 1 4 0v1");
}
</style><g class="nrj6p8qat"><path class="ykwse2b1c"/><path class="ws8417b0i"/></g>`,
		"fallback": "coolicons:calendar-lock-corner-duocolor-round",
	});
}

export default Component;
