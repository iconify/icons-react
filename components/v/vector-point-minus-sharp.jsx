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
		"content": `<style>.ftxq3db6l {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 8L14 8L14 14L8 14L8 8ZM2 20L2 19C2 15 4.5 11 8 11M14 11C18 11 22 9 22 5L22 4M15 19L23 19");
}
</style><path class="ftxq3db6l"/>`,
		"fallback": "keyline-icons:vector-point-minus-sharp",
	});
}

export default Component;
