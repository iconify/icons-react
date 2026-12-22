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
		"content": `<style>.f3a7debos {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 20c-.919.459-2-.081-2-1V7c.001-.85 1.349-1.674 2-2l4-2v15ZM19 4c.919-.459 2 .081 2 1v4.675h-.987a7 7 0 0 0-4.054-.604H15V6Zm-2 17c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}

.ft5dv1b6b {
  fill: none;
}

.pco3v1b7y {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 6l4-2c.919-.459 2 .081 2 1v4.675M9 3l6 3M9 18l-4 2c-.919.46-2-.081-2-1V7c0-.613.774-1.387 2-2l4-2m6 3v3.071M9 3v15m8 3c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}
</style><g class="ft5dv1b6b"><path class="f3a7debos"/><path class="pco3v1b7y"/></g>`,
		"fallback": "coolicons:map-map-pin-corner-duotone",
	});
}

export default Component;
