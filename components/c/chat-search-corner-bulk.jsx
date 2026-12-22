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

.ldjj6qpdj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 19V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v6.859a1 1 0 0 1-1.439.899a5.75 5.75 0 0 0-2.65-.592a5.7 5.7 0 0 0-2.629.671a5.75 5.75 0 0 0-2.042 1.789a5.76 5.76 0 0 0-1.012 2.52a1 1 0 0 1-.989.854H8c-.478 0-.973.388-1.294.708l-1.999 1.999a1.36 1.36 0 0 1-1.186.382C2.572 20.928 2 19.898 2 19");
}
</style><g class="cuyn6tgcc"><path class="ldjj6qpdj"/><path class="fkaciwbhb"/></g>`,
		"fallback": "coolicons:chat-search-corner-bulk",
	});
}

export default Component;
