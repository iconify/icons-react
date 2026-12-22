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

.dnasocy6q {
  d: path("m17.293 21.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}

.exwjlhxpk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022c2.541.382 4.394 2.241 5.164 4.639c.307.96.438 1.969.438 2.975a1 1 0 0 1-1 1h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a2.97 2.97 0 0 0-.774 1.334a2.96 2.96 0 0 0-.011 1.542A1.002 1.002 0 0 1 11.121 20Z");
}
</style><g class="cuyn6tgcc"><path class="exwjlhxpk"/><path class="dnasocy6q"/></g>`,
		"fallback": "coolicons:cloud-download-corner-bulk-round",
	});
}

export default Component;
