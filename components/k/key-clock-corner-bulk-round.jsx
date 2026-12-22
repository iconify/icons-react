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

.gmbokubfh {
  d: path("m12.293 3.293l1-1a.999.999 0 1 1 1.414 1.414L14.414 4l1.293 1.293a1 1 0 0 1-.845 1.697a1.001 1.001 0 0 1-1.698.846l-1.292-1.293l-3.165 3.164a.999.999 0 1 1-1.414-1.414Zm1.1 12.76a5.001 5.001 0 1 1 9.213 3.896a5.001 5.001 0 0 1-9.213-3.896m1.842 3.114a3.002 3.002 0 0 0 5.529-2.334a3.001 3.001 0 0 0-5.529 2.334M19 17a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}

.y9kbw7bwk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.707 8.293a3.83 3.83 0 1 1-5.416 5.416a3.83 3.83 0 0 1 5.416-5.416");
}
</style><g class="cuyn6tgcc"><path class="y9kbw7bwk"/><path class="gmbokubfh"/></g>`,
		"fallback": "coolicons:key-clock-corner-bulk-round",
	});
}

export default Component;
