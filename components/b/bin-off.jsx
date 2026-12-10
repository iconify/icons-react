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
		"content": `<style>.n7dxlbp_j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 2L14 2M4 7L7 7M12.6569 7L20 7M18 18L18 19C18 20.6569 16.6569 22 15 22L9 22C7.3432 22 6 20.6569 6 19L6 7L7 7M12.6569 7L18 7L18 12.3431M2 2L22 22");
}
</style><path class="n7dxlbp_j"/>`,
		"fallback": "keyline-icons:bin-off",
	});
}

export default Component;
