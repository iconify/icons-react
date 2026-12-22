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
		"content": `<style>.rn65jrx0d {
  fill: currentColor;
  d: path("m13.168 5.445l1.445-2.168a1.69 1.69 0 0 1 2.782-.045l3.256 4.559a2.03 2.03 0 0 1 .257 1.88a2.04 2.04 0 0 1-1.416 1.271l1.639 3.826A2.32 2.32 0 0 1 19 18h-1v3a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1h2a.32.32 0 0 0 .293-.444l-2.212-5.162A.997.997 0 0 1 18 9h1a.03.03 0 0 0 .024-.046L16.028 4.76l-1.196 1.795a1 1 0 0 1-1.664-1.11m-1.805 6.046L13 14.764A2.234 2.234 0 0 1 11 18H9v3a1 1 0 0 1-2 0v-3H5a2.235 2.235 0 0 1-2-3.236l1.637-3.273a2.07 2.07 0 0 1-.36-2.71l2.336-3.504a1.67 1.67 0 0 1 2.774 0l2.336 3.504a2.07 2.07 0 0 1-.36 2.71");
}
</style><path class="rn65jrx0d"/>`,
		"fallback": "coolicons:trees-fill-round",
	});
}

export default Component;
