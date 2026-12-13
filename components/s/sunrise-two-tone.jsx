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
		"content": `<style>.lm6_mj63l {
  d: path("M7.5 18C7.5 15.5147 9.5147 13.5 12 13.5C14.4853 13.5 16.5 15.5147 16.5 18M2 18H3.5M20.5 18H22M4.9289 10.9289L5.9896 11.9896M19.0711 10.9289L18.0104 11.9896");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.te6y77d1p {
  stroke-opacity: 0.4;
  d: path("M2 22H22M12 9V2M8.5 5.5L12 2L15.5 5.5");
}

.wylw0cbpn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 12.5C15.0376 12.5 17.5 14.9624 17.5 18C17.5 18.5523 17.0523 19 16.5 19L7.5 19C6.9477 19 6.5 18.5523 6.5 18C6.5 14.9624 8.9624 12.5 12 12.5Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="wylw0cbpn"/><path class="te6y77d1p"/><path class="lm6_mj63l"/></g>`,
		"fallback": "keyline-icons:sunrise-two-tone",
	});
}

export default Component;
