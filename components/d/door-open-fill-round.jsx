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
		"content": `<style>.z7_g2gbzb {
  fill: currentColor;
  d: path("M5 8.123a5 5 0 0 1 3.787-4.851l4-1A1.783 1.783 0 0 1 15 4v.099A5.01 5.01 0 0 1 19 9v11h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V9c0-1.27-.804-2.405-2-2.83V21a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2h2ZM10 11a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Z");
}
</style><path class="z7_g2gbzb"/>`,
		"fallback": "coolicons:door-open-fill-round",
	});
}

export default Component;
