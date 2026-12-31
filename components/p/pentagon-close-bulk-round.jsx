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

.ew0op4b7o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.155 22h-6.31a5 5 0 0 1-4.824-3.684l-1.684-6.17a5 5 0 0 1 1.755-5.263L8.931 3.12a5 5 0 0 1 6.138 0l4.839 3.763a5 5 0 0 1 1.755 5.263l-1.684 6.17A5 5 0 0 1 15.155 22");
}

.zxsd0abvf {
  d: path("M10.707 10.293L12 11.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L13.414 13l1.293 1.293a.999.999 0 1 1-1.414 1.414L12 14.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L10.586 13l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="ew0op4b7o"/><path class="zxsd0abvf"/></g>`,
		"fallback": "coolicons:pentagon-close-bulk-round",
	});
}

export default Component;
