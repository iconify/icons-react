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

.ypd2_6smq {
  d: path("M15 2L22 2L16 8L23 8");
}

.z8wuzpbza {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 1C12.5523 1 13 1.4477 13 2L13 8C13 9.6569 14.3431 11 16 11L22 11C22.5523 11 23 11.4477 23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1ZM11 12.277L11 18.5L13 18.5L13 12C13 11.8188 12.9507 11.6409 12.8575 11.4855L9.343 5.628L7.628 6.657L11 12.277Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="z8wuzpbza"/><path class="ypd2_6smq"/></g>`,
		"fallback": "keyline-icons:clock-z-sharp-fill",
	});
}

export default Component;
