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

.f9rtlkbhv {
  d: path("m4.293 4.879l4.414 4.414c.315.315.825.707 1.293.707h4c.468 0 .98-.395 1.293-.707l1.042-1.042l.001-.001l2.957-2.957v-.001l.414-.413a.999.999 0 1 1 1.414 1.414l-4.414 4.414C15.992 11.422 15.039 12 14 12h-4c-1.039 0-1.991-.577-2.707-1.293L2.879 6.293a.999.999 0 1 1 1.414-1.414m10.943 9.953A3 3 0 1 1 18 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M18.01 20a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.u5e_dktqx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.886 20H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3.797a1 1 0 0 1-1.499.867A4.95 4.95 0 0 0 18.227 11h-.454A5 5 0 0 0 13 15.943c-.012.4.059.798.208 1.169l.607 1.517A1 1 0 0 1 12.886 20");
}
</style><g class="cuyn6tgcc"><path class="u5e_dktqx"/><path class="f9rtlkbhv"/></g>`,
		"fallback": "coolicons:mail-help-corner-bulk",
	});
}

export default Component;
