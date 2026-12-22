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

.tk5lf8bih {
  stroke-opacity: 0.4;
  d: path("M15 17h6");
}

.wmrqr4bpl {
  d: path("M12.355 21H4V5h16v8M4 9h16M8 3v2m8-2v2");
}
</style><g class="nrj6p8qat"><path class="tk5lf8bih"/><path class="wmrqr4bpl"/></g>`,
		"fallback": "coolicons:calendar-minus-corner-duocolor-sharp",
	});
}

export default Component;
