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
		"content": `<style>.bpe8bacdx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v8a1 1 0 0 1-1 1h-6a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}

.cuyn6tgcc {
  fill: currentColor;
}

.lzvaq8b_w {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l4-4a2.415 2.415 0 0 1 3.414 0l2.675 2.675a.999.999 0 1 1-1.414 1.414l-2.675-2.675a.415.415 0 0 0-.586 0l-4 4a.999.999 0 1 1-1.414-1.414M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="bpe8bacdx"/><path class="lzvaq8b_w"/></g>`,
		"fallback": "coolicons:image-minus-corner-bulk",
	});
}

export default Component;
