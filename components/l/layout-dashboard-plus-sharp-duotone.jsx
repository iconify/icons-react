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
		"content": `<style>.b55050b1p {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L10 3L10 12L3 12L3 3ZM3 16L10 16L10 21L3 21L3 16ZM14 12L21 12L21 21L14 21L14 12ZM17.5 2L17.5 9M14 5.5L21 5.5");
}
</style><path class="b55050b1p"/>`,
		"fallback": "keyline-icons:layout-dashboard-plus-sharp-duotone",
	});
}

export default Component;
