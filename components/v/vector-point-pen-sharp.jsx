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
		"content": `<style>.efh30_g6h {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 5L14 5L14 11L8 11L8 5ZM2 17L2 16C2 12 4.5 8 8 8M14 8C18 8 22 6 22 2L22 1M21.4142 16.6329L17.1715 20.8755L13.2189 21.9998L14.3431 18.0471L18.5858 13.8044C18.9609 13.4294 19.4696 13.2186 20 13.2186C21.1046 13.2186 22 14.1141 22 15.2186C22 15.7491 21.7893 16.2578 21.4142 16.6329Z");
}
</style><path class="efh30_g6h"/>`,
		"fallback": "keyline-icons:vector-point-pen-sharp",
	});
}

export default Component;
