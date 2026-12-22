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

.kcstwizkx {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a.997.997 0 0 0 1 1h1.586L14 5.414Zm-4 8c0 .265-.105.52-.293.707L9.414 16l.293.293A1 1 0 0 1 10 17v1a1 1 0 0 1 0 2a2 2 0 0 1-2-2v-.586l-.707-.707a1 1 0 0 1 0-1.414L8 14.586V14a2 2 0 0 1 2-2a1 1 0 0 1 0 2Zm6-1v.586l.707.707a1 1 0 0 1 0 1.414l-.707.707V18a2 2 0 0 1-2 2a1 1 0 0 1 0-2v-1c0-.265.105-.52.293-.707l.293-.293l-.293-.293A1 1 0 0 1 14 15v-1a1 1 0 0 1 0-2a2 2 0 0 1 2 2");
}

.vqyt1wbnn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="vqyt1wbnn"/><path class="kcstwizkx"/></g>`,
		"fallback": "coolicons:file-braces-bulk-round",
	});
}

export default Component;
