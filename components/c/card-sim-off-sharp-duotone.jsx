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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zxk_7wbcq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20 20L20 22C20 22.5523 19.5523 23 19 23L5 23C4.4477 23 4 22.5523 4 22L4 4L20 20ZM11 11L9 11C8.4477 11 8 11.4477 8 12L8 18C8 18.5523 8.4477 19 9 19L15 19C15.5523 19 16 18.5523 16 18L16 16L11 11ZM14 14L14 17L10 17L10 13L13 13L14 14ZM4.702 1.0451C4.7961 1.0158 4.8962 1 5 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L19.7071 6.2929C19.8946 6.4804 20 6.7348 20 7L20 16.3431L4.702 1.0451Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="zxk_7wbcq"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:card-sim-off-sharp-duotone",
	});
}

export default Component;
