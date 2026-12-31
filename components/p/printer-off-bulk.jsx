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
		"content": `<style>.ar245lbod {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21.239 16.997L10.243 6H19a3 3 0 0 1 3 3v6a3 3 0 0 1-.761 1.997M6 6l12 12H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ie1t7vbkt {
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-2.532-2.532A2.99 2.99 0 0 1 16 22H8a3.004 3.004 0 0 1-3-3v-2a3.004 3.004 0 0 1 3-3h4.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M19 5v2a1 1 0 0 1-2 0V5c0-.268-.108-.525-.299-.713A.96.96 0 0 0 16 4H9a1 1 0 0 1 0-2h7a3 3 0 0 1 3 3M7.999 16A1 1 0 0 0 7 17v2c0 .268.108.525.299.713A.96.96 0 0 0 8 20h8c.268 0 .525-.108.713-.299A.96.96 0 0 0 17 19v-.586L14.586 16Z");
}
</style><g class="cuyn6tgcc"><path class="ar245lbod"/><path class="ie1t7vbkt"/></g>`,
		"fallback": "coolicons:printer-off-bulk",
	});
}

export default Component;
