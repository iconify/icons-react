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

.oe_noi5wv {
  d: path("m4.447 4.106l8 4a1 1 0 0 1 .153.094l4 3a1 1 0 0 1-1.2 1.6l-3.462-2.597l-2.861 1.717l2.37 1.186a1 1 0 0 1 .385 1.449l-1.274 1.91l7.758 2.586c.377.126.893.216 1.261.012c.363-.202.423-.69.423-1.063a1 1 0 0 1 2 0c0 2.543-2.008 3.718-4.316 2.949l-9-3h-.001l-5.999-2a1.001 1.001 0 0 1 .632-1.898l5.276 1.759l.948-1.422l-2.987-1.494a.998.998 0 0 1-.067-1.751L9.923 9.08l-6.37-3.186a1 1 0 1 1 .894-1.788");
}

.ujjkb6bzk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13.158 4.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558");
}
</style><g class="cuyn6tgcc"><path class="ujjkb6bzk"/><path class="oe_noi5wv"/></g>`,
		"fallback": "coolicons:skiing-bulk-sharp",
	});
}

export default Component;
