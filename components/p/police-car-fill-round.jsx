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
		"content": `<style>.cy_6vc7jf {
  fill: currentColor;
  d: path("M8 4a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2Zm9 0a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2Zm-3 2v1h1.764c1.749 0 3.348.988 4.13 2.553l.578 1.155q.072.144.135.292H21a1 1 0 0 1 0 2v3c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H9v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-3a1 1 0 0 1 0-2h.393q.063-.148.135-.292l.578-1.155A4.62 4.62 0 0 1 8.236 7H10V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1m1.528 3H8.472a3 3 0 0 0-2.681 1.654L5.618 11h12.764l-.171-.342l-.002-.004A3 3 0 0 0 15.528 9M8 14a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm8.01 0H16a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="cy_6vc7jf"/>`,
		"fallback": "coolicons:police-car-fill-round",
	});
}

export default Component;
