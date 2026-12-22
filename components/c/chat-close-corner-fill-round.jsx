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
		"content": `<style>.wae4-zbno {
  fill: currentColor;
  d: path("M2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.121a1 1 0 0 1-1.249.969a3 3 0 0 0-.747-.09h-3.995A2.985 2.985 0 0 0 13 16.009V17a1 1 0 0 1-1 1H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17m14.707-1.707L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="wae4-zbno"/>`,
		"fallback": "coolicons:chat-close-corner-fill-round",
	});
}

export default Component;
