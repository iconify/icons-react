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
		"content": `<style>.c6m9-ezhz {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m14 9.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.x2fb_nb8p {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.106 7.553l1-2C4.847 4.072 6.31 3.001 8 3h8c1.69.001 3.153 1.072 3.894 2.552l1 2.001c.07.139.106.292.106.447v4a1 1 0 0 1-1 1h-3.981A2.993 2.993 0 0 0 13 16.019V20a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V8c0-.155.036-.308.106-.447");
}
</style><g class="cuyn6tgcc"><path class="x2fb_nb8p"/><path class="c6m9-ezhz"/></g>`,
		"fallback": "coolicons:package-close-corner-bulk-round",
	});
}

export default Component;
