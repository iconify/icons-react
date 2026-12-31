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
		"content": `<style>.pij-h4b0j {
  fill: currentColor;
  d: path("M13 3v9.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0l-3-3a.999.999 0 1 1 1.414-1.414L11 12.586V3a1 1 0 0 1 2 0M9 6v3a2.999 2.999 0 0 0-2.121 5.121l3 3a3 3 0 0 0 4.242 0l3-3A3 3 0 0 0 15 9V6h4a3 3 0 0 1 3 3v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V9a3 3 0 0 1 3-3Z");
}
</style><path class="pij-h4b0j"/>`,
		"fallback": "coolicons:import-fill-round",
	});
}

export default Component;
