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

.rfzvu2p5w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 12v3a3 3 0 0 0 3 3h3c.797 0 1.558-.315 2.12-.879l5.173-5.171a1 1 0 0 1 1.707.707V16a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h3.343a1.002 1.002 0 0 1 .707 1.707L6.879 9.879A3 3 0 0 0 6 12");
}

.wr4vhrb1h {
  d: path("M8 12c0-.265.105-.52.293-.707L16.586 3a2 2 0 0 1 2.828 0L21 4.586a2 2 0 0 1 0 2.828l-2.292 2.293h-.001l-6 6A1 1 0 0 1 12 16H9a1 1 0 0 1-1-1Z");
}
</style><g class="cuyn6tgcc"><path class="rfzvu2p5w"/><path class="wr4vhrb1h"/></g>`,
		"fallback": "coolicons:note-edit-bulk-round",
	});
}

export default Component;
