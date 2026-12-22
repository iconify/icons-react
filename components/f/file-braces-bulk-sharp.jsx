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
		"content": `<style>.aokfehb7x {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414Zm-4 6v1c0 .265-.105.52-.293.707L9.414 16l.293.293A1 1 0 0 1 10 17v1a1 1 0 0 1 0 2H9a1 1 0 0 1-1-1v-1.586l-.707-.707a1 1 0 0 1 0-1.414L8 14.586V13a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2m5-2a1 1 0 0 1 1 1v1.586l.707.707a1 1 0 0 1 0 1.414l-.707.707V19a1 1 0 0 1-1 1h-1a1 1 0 0 1 0-2v-1c0-.265.105-.52.293-.707l.293-.293l-.293-.293A1 1 0 0 1 14 15v-1a1 1 0 0 1 0-2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.y7hl_mbmd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="y7hl_mbmd"/><path class="aokfehb7x"/></g>`,
		"fallback": "coolicons:file-braces-bulk-sharp",
	});
}

export default Component;
