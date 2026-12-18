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
		"content": `<style>.fl5j1vbvh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 1L22 1C22.5523 1 23 1.4477 23 2L23 10C23 10.5523 22.5523 11 22 11L14 11C12.3431 11 11 12.3431 11 14L11 18C11 18.5523 10.5523 19 10 19L2 19C1.4477 19 1 18.5523 1 18L1 2C1 1.4477 1.4477 1 2 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.muy_8po3o {
  d: path("M1.3954 4.7397L2 5L11.2929 9C11.7154 9.2817 12.2846 9.2817 12.7071 9L22 5L22.6046 4.7397M18 20C18 21.1046 17.1046 22 16 22C14.8954 22 14 21.1046 14 20C14 18.8954 14.8954 18 16 18C17.1046 18 18 18.8954 18 20ZM17.4142 18.5858L21.5 14.5L21.7929 14.2071M20.4393 15.5607L22 17.1214L22.2929 17.4143");
}
</style><g class="gp_8x1bzb"><path class="fl5j1vbvh"/><path class="muy_8po3o"/></g>`,
		"fallback": "keyline-icons:mail-key-sharp-duotone",
	});
}

export default Component;
