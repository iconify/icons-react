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

.g84vqppsq {
  d: path("M17 7v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0V7a5 5 0 0 1 10 0m4.321 12.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}

.nj7ygob7o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 8h8c.968 0 1.907.277 2.718.805a5.04 5.04 0 0 1 1.846 2.15a1 1 0 0 1-1.153 1.383a5.838 5.838 0 0 0-6.654 8.223A1 1 0 0 1 11.859 22H8a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="nj7ygob7o"/><path class="g84vqppsq"/></g>`,
		"fallback": "coolicons:lock-search-corner-bulk-round",
	});
}

export default Component;
