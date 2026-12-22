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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.geugu5vcd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9.747 20.828C6.78 18.776 3 14.861 3 10a6.999 6.999 0 1 1 14 0q0 .628-.083 1.251a6.835 6.835 0 0 0-5.689 5.829a1 1 0 0 1-.038.167L10.316 20Z");
}

.zflb-ubtp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.747 20.828C6.78 18.776 3 14.86 3 10a7 7 0 1 1 14 0q0 .538-.06 1.061M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m12 11a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="geugu5vcd"/><path class="zflb-ubtp"/></g>`,
		"fallback": "coolicons:map-pin-search-corner-duotone-round",
	});
}

export default Component;
