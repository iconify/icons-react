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

.rqxq1cciv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 19v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-5.056a4.94 4.94 0 0 1 .528-2.236L5 5.764A5 5 0 0 1 9.472 3h5.056A5 5 0 0 1 19 5.764l1.472 2.944c.35.694.53 1.46.528 2.236V16c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1Zm9.382-10l-1.171-2.342A3 3 0 0 0 16.1 5.445l-.003-.002A2.95 2.95 0 0 0 14.528 5H9.472c-.554 0-1.096.153-1.569.443l-.003.002l-.011.006l-.002.002A2.95 2.95 0 0 0 6.803 6.63l-.001.002l-.013.026L5.618 9Z");
}

.zaa6dhb7r {
  d: path("M3 11a1 1 0 0 1 0-2h.382L5 5.764A5 5 0 0 1 9.472 3h5.056A5 5 0 0 1 19 5.764L20.618 9H21a1 1 0 0 1 0 2Zm15.382-2l-1.171-2.342A3 3 0 0 0 14.528 5H9.472a3 3 0 0 0-2.683 1.658L5.618 9ZM8 13h.01a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2m8 0h.01a1 1 0 0 1 0 2H16a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="rqxq1cciv"/><path class="zaa6dhb7r"/></g>`,
		"fallback": "coolicons:car-bulk-round",
	});
}

export default Component;
