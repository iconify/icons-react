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
		"content": `<style>.prlufnbur {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m12.946-4.607A5 5 0 0 1 15 12a1 1 0 0 1 0-2a3 3 0 1 0 0-6a1 1 0 0 1 0-2a4.9 4.9 0 0 1 1.946.393M14 20.471V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .826-3.298A6.9 6.9 0 0 1 5.11 15.18a6.9 6.9 0 0 1 3.208-1.146a6.9 6.9 0 0 1 3.369.5a1 1 0 0 1 .541 1.307l-.001.002a3.004 3.004 0 0 0 1.273 3.762a1 1 0 0 1 .5.866M21 16a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><path class="prlufnbur"/>`,
		"fallback": "coolicons:users-minus-corner-fill-round",
	});
}

export default Component;
