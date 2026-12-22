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
		"content": `<style>.b058b4bnw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.125 11.875a3 3 0 0 0-1.95-.875h-.349a3 3 0 0 0-1.844.771l-.107.104l-4 4A3 3 0 0 0 11 18v1a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v4.336a1.002 1.002 0 0 1-1.707.707Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.teiv4gi2q {
  d: path("m4.293 4.879l4.414 4.414c.315.315.825.707 1.293.707h4c.468 0 .98-.395 1.293-.707l1.042-1.042l.001-.001l2.957-2.957v-.001l.414-.413a.999.999 0 1 1 1.414 1.414l-.413.414h-.001l-4 4C15.992 11.422 15.039 12 14 12h-4c-1.039 0-1.991-.577-2.707-1.293L2.879 6.293a.999.999 0 1 1 1.414-1.414m9 12.414L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1v-3c0-.265.105-.52.293-.707");
}
</style><g class="cuyn6tgcc"><path class="b058b4bnw"/><path class="teiv4gi2q"/></g>`,
		"fallback": "coolicons:mail-edit-corner-bulk",
	});
}

export default Component;
