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
		"content": `<style>.riy7_lyws {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h6a3 3 0 1 1 0 6H6a3 3 0 1 1 0-6zm0 16H6a3 3 0 1 1 0-6h6.128M7 7zm0 10zm9-1l4 4m0-4l-4 4");
}
</style><path class="riy7_lyws"/>`,
		"fallback": "coolicons:server-close-corner-round",
	});
}

export default Component;
