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
		"content": `<style>.c1uh9kptk {
  fill: currentColor;
  d: path("M12.347 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499c.491.429.892.949 1.182 1.533c.292.582.465 1.217.511 1.867a1 1 0 0 1-1.494.94a2.96 2.96 0 0 0-1.33-.392a2.96 2.96 0 0 0-1.365.246c-.43.187-.81.473-1.109.834c-.3.36-.512.786-.616 1.243a1 1 0 0 1-.749.749a2.95 2.95 0 0 0-1.425.781a2.997 2.997 0 0 0 .114 4.4A1.002 1.002 0 0 1 12.347 22M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="c1uh9kptk"/>`,
		"fallback": "coolicons:house-plus-corner-fill-round",
	});
}

export default Component;
