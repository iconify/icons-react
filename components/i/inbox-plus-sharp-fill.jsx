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

.ljp6ncbhi {
  fill: currentColor;
  d: path("M2 13L8 13L10 16L14 16L16 13L22 13L22 19C22 19.5523 21.552 20 21 20L3 20C2.448 20 2 19.5523 2 19Z");
  stroke: none;
}

.q9q1t8bsf {
  d: path("M18.6025 6.6133L22 12.1534L22 20L2 20L2 12.1534L5.3975 6.6133M2 13L8 13L10 16L14 16L16 13L22 13M12 3L12 10M8.5 6.5L15.5 6.5");
}
</style><g class="gp_8x1bzb"><path class="ljp6ncbhi"/><path class="q9q1t8bsf"/></g>`,
		"fallback": "keyline-icons:inbox-plus-sharp-fill",
	});
}

export default Component;
