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
		"content": `<style>.euf_deeiy {
  d: path("M12.355 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v4M4 9h16M8 3v2m8-2v2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tk5lf8bih {
  stroke-opacity: 0.4;
  d: path("M15 17h6");
}
</style><g class="nrj6p8qat"><path class="tk5lf8bih"/><path class="euf_deeiy"/></g>`,
		"fallback": "coolicons:calendar-minus-corner-duocolor-round",
	});
}

export default Component;
