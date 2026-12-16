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
		"content": `<style>.a4n39ubhf {
  fill: currentColor;
  d: path("M18 8C18.5523 8 19 8.4477 19 9C19 9.5523 18.5523 10 18 10C17.4477 10 17 9.5523 17 9C17 8.4477 17.4477 8 18 8Z");
  stroke: none;
}

.ghs8rlbbn {
  d: path("M18 5C20.2091 5 22 6.7909 22 9C22 11.2091 20.2091 13 18 13C15.7909 13 14 11.2091 14 9C14 6.7909 15.7909 5 18 5Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qmy66kb_k {
  stroke-opacity: 0.4;
  d: path("M1.7191 4.7593L9.0001 11L1.6508 17.2993M19 19L10 19");
}
</style><g class="gp_8x1bzb"><path class="qmy66kb_k"/><path class="ghs8rlbbn"/><path class="a4n39ubhf"/></g>`,
		"fallback": "keyline-icons:terminal-record-sharp-duotone",
	});
}

export default Component;
