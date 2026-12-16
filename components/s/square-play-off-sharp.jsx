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
		"content": `<style>.qoxuf4psf {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 21L3 21L3 3M7.6569 3L21 3L21 16.3431M8.241 8.241L8.241 16.6987L13.4458 13.4458M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="qoxuf4psf"/>`,
		"fallback": "keyline-icons:square-play-off-sharp",
	});
}

export default Component;
