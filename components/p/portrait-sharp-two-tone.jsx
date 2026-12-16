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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.j6alk9byz {
  d: path("M5 2L19 2L19 22L5 22L5 2ZM12 8C13.1046 8 14 8.8954 14 10C14 11.1046 13.1046 12 12 12C10.8954 12 10 11.1046 10 10C10 8.8954 10.8954 8 12 8ZM8 22L8 20C8 17.7909 9.7909 16 12 16C14.2091 16 16 17.7909 16 20L16 22");
}

.ocvblg1yr {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 2C4 1.4477 4.4477 1 5 1L19 1C19.5523 1 20 1.4477 20 2L20 22C20 22.5523 19.5523 23 19 23L5 23C4.4477 23 4 22.5523 4 22L4 2Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ocvblg1yr"/><path class="j6alk9byz"/></g>`,
		"fallback": "keyline-icons:portrait-sharp-two-tone",
	});
}

export default Component;
