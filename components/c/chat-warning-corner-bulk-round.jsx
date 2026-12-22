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
		"content": `<style>.api2gobnj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.347a1 1 0 0 1-1.749.662A3.002 3.002 0 0 0 15 15v2a1 1 0 0 1-1 1H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17");
}

.cuyn6tgcc {
  fill: currentColor;
}

.nw-kzcccn {
  d: path("M19 18a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="api2gobnj"/><path class="nw-kzcccn"/></g>`,
		"fallback": "coolicons:chat-warning-corner-bulk-round",
	});
}

export default Component;
