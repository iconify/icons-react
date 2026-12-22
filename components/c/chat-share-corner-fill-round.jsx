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
		"content": `<style>.fhwxzhx2h {
  fill: currentColor;
  d: path("M22 11a1 1 0 0 1-1 1h-4a3 3 0 0 0-2.656 4.407a1 1 0 0 1-.176 1.175l-.125.125a1 1 0 0 1-.707.293H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5Zm0 8a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1Z");
}
</style><path class="fhwxzhx2h"/>`,
		"fallback": "coolicons:chat-share-corner-fill-round",
	});
}

export default Component;
