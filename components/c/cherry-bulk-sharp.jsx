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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.hfbyaz-gz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.447 3.106a1 1 0 0 1 .447 1.341a6.9 6.9 0 0 1-2.324 2.666c-2.7 1.8-6.486 1.477-9.125-.281a1 1 0 0 1-.313-1.328a6.4 6.4 0 0 1 2.345-2.366c2.613-1.536 6.307-1.363 8.97-.032M3 18a4 4 0 1 1 8 0a4 4 0 0 1-8 0m10 0a4 4 0 1 1 8 0a4 4 0 0 1-8 0");
}

.lw-3traqk {
  d: path("M9.174 8.279a9 9 0 0 1-5.729-1.447a1 1 0 0 1-.313-1.328a6.4 6.4 0 0 1 2.345-2.366c2.613-1.536 6.306-1.363 8.969-.033l.001.001a1 1 0 0 1 .553.88V4c0 .766.138 1.528.374 2.256c.243.749.577 1.464.908 2.178c.206.444.411.889.601 1.34q.315.74.556 1.506c.373 1.205.563 2.459.561 3.72a1 1 0 0 1-2 0a10.5 10.5 0 0 0-.472-3.128c-.277-.895-.667-1.748-1.061-2.597s-.786-1.702-1.057-2.599c-.588.712-1.233 1.373-1.877 2.033c-1.273 1.304-2.683 2.708-3.255 4.484A5.9 5.9 0 0 0 8 15a1 1 0 0 1-2 0a7.9 7.9 0 0 1 .374-2.42a8.7 8.7 0 0 1 .971-2.029c.526-.821 1.162-1.563 1.829-2.272M5.47 5.676c2.315 1.054 5.374.903 7.052-1.202c-2.262-.734-5.333-.643-7.052 1.202");
}
</style><g class="cuyn6tgcc"><path class="hfbyaz-gz"/><path class="lw-3traqk"/></g>`,
		"fallback": "coolicons:cherry-bulk-sharp",
	});
}

export default Component;
