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

.pgqfo_bwf {
  d: path("M6.26 8.045C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022a6 6 0 0 1 2.151.755c2.147 1.246 3.217 3.547 3.415 5.951A5.002 5.002 0 0 1 18 20H7a6 6 0 0 1-.74-11.955M18 18a3 3 0 0 0 0-6a1 1 0 0 1-1-1c0-.799-.098-1.602-.343-2.364c-.535-1.666-1.775-3.005-3.555-3.272c-1.703-.255-3.268.571-4.235 1.956a6.6 6.6 0 0 0-.905 1.955A1 1 0 0 1 7 10a3.95 3.95 0 0 0-1.557.314A4 4 0 0 0 7 18Z");
}

.qq7y_sbgc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022a6 6 0 0 1 2.151.755c2.147 1.246 3.217 3.547 3.415 5.951A5.002 5.002 0 0 1 18 20Z");
}
</style><g class="cuyn6tgcc"><path class="qq7y_sbgc"/><path class="pgqfo_bwf"/></g>`,
		"fallback": "coolicons:cloud-bulk-round",
	});
}

export default Component;
