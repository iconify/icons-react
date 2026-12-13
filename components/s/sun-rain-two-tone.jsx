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
		"content": `<style>.be26bybkf {
  stroke-opacity: 0.4;
  d: path("M4 16H20M7 20L6 22M12 20L11 22M17 20L16 22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.td12ntd-u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 6.5C15.0376 6.5 17.5 8.9628 17.5 12C17.5 12.5523 17.0523 13 16.5 13L7.5 13C6.9477 13 6.5 12.5523 6.5 12C6.5 8.9628 8.9624 6.5 12 6.5Z");
  stroke: none;
}

.vxj3-2dlm {
  d: path("M7.5 12C7.5 9.515 9.5147 7.5 12 7.5C14.4853 7.5 16.5 9.515 16.5 12M2 12H3.5M20.5 12H22M4.9289 4.929L5.9896 5.99M19.0711 4.929L18.0104 5.99M12 3.5V2");
}
</style><g class="nrj6p8qat"><path class="td12ntd-u"/><path class="be26bybkf"/><path class="vxj3-2dlm"/></g>`,
		"fallback": "keyline-icons:sun-rain-two-tone",
	});
}

export default Component;
