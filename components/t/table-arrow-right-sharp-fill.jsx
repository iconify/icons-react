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

.lncm_1bub {
  fill: currentColor;
  d: path("M3 3L21 3L21 9L3 9Z");
  stroke: none;
}

.xcyfttkyg {
  d: path("M12 21L3 21L3 3L21 3L21 12M3 9L21 9M3 15L12 15M9 9L9 21M14 18L21 18M17.7071 14.7071L21 18L17.7071 21.2929");
}
</style><g class="gp_8x1bzb"><path class="lncm_1bub"/><path class="xcyfttkyg"/></g>`,
		"fallback": "keyline-icons:table-arrow-right-sharp-fill",
	});
}

export default Component;
