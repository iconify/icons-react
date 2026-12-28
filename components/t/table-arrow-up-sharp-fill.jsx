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
		"content": `<style>.dla-nwb7i {
  d: path("M12 21L3 21L3 3L21 3L21 12M3 9L21 9M3 15L12 15M9 9L9 21M18 22L18 15M14.7071 18.2929L18 15L21.2929 18.2929");
}

.gp_8x1bzb {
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
</style><g class="gp_8x1bzb"><path class="lncm_1bub"/><path class="dla-nwb7i"/></g>`,
		"fallback": "keyline-icons:table-arrow-up-sharp-fill",
	});
}

export default Component;
