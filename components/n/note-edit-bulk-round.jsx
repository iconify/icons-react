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

.wr4vhrb1h {
  d: path("M8 12c0-.265.105-.52.293-.707L16.586 3a2 2 0 0 1 2.828 0L21 4.586a2 2 0 0 1 0 2.828l-2.292 2.293h-.001l-6 6A1 1 0 0 1 12 16H9a1 1 0 0 1-1-1Z");
}

.ww9_l4_vw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11 3c.265 0 .52.105.707.293l9 9A1 1 0 0 1 21 13v3a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z");
}
</style><g class="cuyn6tgcc"><path class="ww9_l4_vw"/><path class="wr4vhrb1h"/></g>`,
		"fallback": "coolicons:note-edit-bulk-round",
	});
}

export default Component;
