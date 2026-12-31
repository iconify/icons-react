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

.n0ze4xbwk {
  d: path("m4.293 4.879l4.414 4.414c.315.315.825.707 1.293.707h4c.468 0 .98-.395 1.293-.707l1.042-1.042l.001-.001l2.957-2.957v-.001l.414-.413a.999.999 0 1 1 1.414 1.414l-.413.414h-.001l-4 4C15.992 11.422 15.039 12 14 12h-4c-1.039 0-1.991-.577-2.707-1.293L2.879 6.293a.999.999 0 1 1 1.414-1.414M15 16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733Zm4 0a1 1 0 0 0-2 0Z");
}

.y5c_pqb9f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.227 11h-.454a5 5 0 0 0-4.688 4.048c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18v1a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3.797a1 1 0 0 1-1.499.867A4.95 4.95 0 0 0 18.227 11");
}
</style><g class="cuyn6tgcc"><path class="y5c_pqb9f"/><path class="n0ze4xbwk"/></g>`,
		"fallback": "coolicons:mail-lock-corner-bulk",
	});
}

export default Component;
