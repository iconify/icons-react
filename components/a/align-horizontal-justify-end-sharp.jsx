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
		"content": `<style>.kr0msbc5x {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8L8 8L8 16L3 16ZM12 4L17 4L17 20L12 20ZM21 1L21 23");
}
</style><path class="kr0msbc5x"/>`,
		"fallback": "keyline-icons:align-horizontal-justify-end-sharp",
	});
}

export default Component;
