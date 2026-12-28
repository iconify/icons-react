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

.pdnhdd-ms {
  fill: currentColor;
  d: path("M22 11.2L12 16.2L2 11.2L2 16.12L12 21L22 16.12Z");
  stroke: none;
}

.wikw9m98o {
  d: path("M2 11.2L8.5 3L12.4 8L15 5L22 11.2L22 16.12L12 21L2 16.12L2 11.2ZM2 11.2L12 16.2L22 11.2M12 16.2L12 21");
}
</style><g class="gp_8x1bzb"><path class="pdnhdd-ms"/><path class="wikw9m98o"/></g>`,
		"fallback": "keyline-icons:terrain-sharp-fill",
	});
}

export default Component;
