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

.jg9wqqb2w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v6a1 1 0 0 1-1 1h-6a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5");
}

.mk2wmzbwz {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l3-3a3.83 3.83 0 0 1 5.414 0l1.675 1.675a.999.999 0 1 1-1.414 1.414l-1.675-1.675a1.83 1.83 0 0 0-2.586 0l-3 3a.999.999 0 1 1-1.414-1.414M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="jg9wqqb2w"/><path class="mk2wmzbwz"/></g>`,
		"fallback": "coolicons:image-minus-corner-bulk-round",
	});
}

export default Component;
