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
		"content": `<style>.uaevp3i1p {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L21 3L21 21L3 21ZM3 12L12 3M3 18L18 3M6 21L21 6M12 21L21 12");
}
</style><path class="uaevp3i1p"/>`,
		"fallback": "keyline-icons:square-stripes-sharp",
	});
}

export default Component;
