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

.h5uqb9beu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20 20L20 22C20 22.5523 19.5523 23 19 23L5 23C4.4477 23 4 22.5523 4 22L4 4L20 20ZM4.702 1.0451C4.7961 1.0158 4.8962 1 5 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L19.7071 6.2929C19.8946 6.4804 20 6.7348 20 7L20 16.3431L4.702 1.0451Z");
  stroke: none;
}

.yyi9dxjjr {
  d: path("M19 19L19 22L5 22L5 5M15 15L15 18L9 18L9 12L12 12M1.7071 1.7071L22.2929 22.2929");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="h5uqb9beu"/><path class="yyi9dxjjr"/></g>`,
		"fallback": "keyline-icons:card-sim-off-sharp-two-tone",
	});
}

export default Component;
