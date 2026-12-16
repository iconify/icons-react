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
		"content": `<style>.bdt2smpoz {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 9L15 9L15 15L9 15L9 9ZM8.7071 1.7071L12 5L15.2929 1.7071M8.7071 22.2929L12 19L15.2929 22.2929M1.7071 8.7071L5 12L1.7071 15.2929M22.2929 8.7071L19 12L22.2929 15.2929");
}
</style><path class="bdt2smpoz"/>`,
		"fallback": "keyline-icons:compress-sharp",
	});
}

export default Component;
