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
		"content": `<style>.rfxq0tb1n {
  fill: currentColor;
  d: path("M15 14.99V17a1 1 0 0 1-1 1H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.347a1 1 0 0 1-1.749.662a3 3 0 0 0-3.875-.531A2.99 2.99 0 0 0 15 14.99m4 .01v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="rfxq0tb1n"/>`,
		"fallback": "coolicons:chat-warning-corner-fill-round",
	});
}

export default Component;
