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

.fkaciwbhb {
  d: path("M19.907 21.321a3.83 3.83 0 1 1 1.414-1.414l1.386 1.386a.999.999 0 1 1-1.414 1.414Zm-.614-2.028a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}

.k_b39ccpx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v4.859a1 1 0 0 1-1.439.899a5.75 5.75 0 0 0-2.65-.592a5.7 5.7 0 0 0-2.629.671a5.75 5.75 0 0 0-2.042 1.789a5.76 5.76 0 0 0-1.012 2.52a1 1 0 0 1-.989.854H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17");
}
</style><g class="cuyn6tgcc"><path class="k_b39ccpx"/><path class="fkaciwbhb"/></g>`,
		"fallback": "coolicons:chat-search-corner-bulk-round",
	});
}

export default Component;
