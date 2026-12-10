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
		"content": `<style>.g--kbobhg {
  d: path("M4 3L20 3C20.5523 3 21 3.4477 21 4C21 7.866 16.9706 11 12 11C7.0294 11 3 7.866 3 4C3 3.4477 3.4477 3 4 3ZM7.7 21C7.7 19.8 6.3 19.2 6.3 18C6.3 16.8 7.7 16.2 7.7 15M12.7 21C12.7 19.8 11.3 19.2 11.3 18C11.3 16.8 12.7 16.2 12.7 15M17.7 21C17.7 19.8 16.3 19.2 16.3 18C16.3 16.8 17.7 16.2 17.7 15");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z3t45urkp {
  fill: currentColor;
  d: path("M12 6C12.5523 6 13 6.4477 13 7C13 7.5523 12.5523 8 12 8C11.4477 8 11 7.5523 11 7C11 6.4477 11.4477 6 12 6Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="g--kbobhg"/><path class="z3t45urkp"/></g>`,
		"fallback": "keyline-icons:alarm-smoke",
	});
}

export default Component;
