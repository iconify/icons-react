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

.pg8pl-3vw {
  d: path("M21 10.5V13.5M3 13.5V10.5M3 12H21");
}

.q-3nsmbyd {
  stroke-opacity: 0.4;
  d: path("M3 6C3 4.34315 4.34315 3 6 3M10.5 3H13.5M18 3C19.6569 3 21 4.34315 21 6M21 18C21 19.6569 19.6569 21 18 21M13.5 21H10.5M6 21C4.34315 21 3 19.6569 3 18M12 3V6M12 18V21");
}
</style><g class="nrj6p8qat"><path class="q-3nsmbyd"/><path class="pg8pl-3vw"/></g>`,
		"fallback": "keyline-icons:border-inside-horizontal-two-tone",
	});
}

export default Component;
