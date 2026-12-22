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
		"content": `<style>.nen4t2nao {
  fill: currentColor;
  d: path("M21.901 8H2.099A5.01 5.01 0 0 1 7 4h10a5.01 5.01 0 0 1 4.901 4m-.401 2a.5.5 0 0 1 0 1H18a6.99 6.99 0 0 0-6.697 4.938a6.9 6.9 0 0 0-.255 2.937a.998.998 0 0 1-.992 1.125H7a5 5 0 0 1-5-5v-5ZM13 18a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m-4.75-4H7a1 1 0 0 0 0 2h1.25a1 1 0 0 0 0-2M15 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="nen4t2nao"/>`,
		"fallback": "coolicons:credit-card-clock-corner-fill-round",
	});
}

export default Component;
