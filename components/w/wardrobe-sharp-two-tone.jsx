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
		"content": `<style>.ey4kcla_w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2L21 2L21 20C21 20.5523 20.5523 21 20 21L4 21C3.4477 21 3 20.5523 3 20L3 2Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.k2c601_ta {
  d: path("M1 2L23 2M4 2L4 20L20 20L20 2M12 2L12 15M4 15L20 15M8 7L8 11M16 7L16 11M7 20L7 23M17 20L17 23");
}
</style><g class="gp_8x1bzb"><path class="ey4kcla_w"/><path class="k2c601_ta"/></g>`,
		"fallback": "keyline-icons:wardrobe-sharp-two-tone",
	});
}

export default Component;
