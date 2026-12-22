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

.jb6ac8ble {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}

.v4kd69rte {
  d: path("m13.707 2.293l6 6A1 1 0 0 1 19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707M14 5.414V8h2.586ZM15 13v1h5a1 1 0 0 1 0 2h-1.362a5.7 5.7 0 0 1 1.076 2H20a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2a1 1 0 0 1 .609-.92c-.499-1.082-1.456-1.755-2.609-1.985V17a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-.905c-1.153.23-2.11.903-2.609 1.985A1 1 0 0 1 7 19v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h.286a5.7 5.7 0 0 1 1.076-2H4a1 1 0 0 1 0-2h5v-1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1m-2 1h-2v2h2Z");
}
</style><g class="cuyn6tgcc"><path class="jb6ac8ble"/><path class="v4kd69rte"/></g>`,
		"fallback": "coolicons:file-vector-bulk-sharp",
	});
}

export default Component;
