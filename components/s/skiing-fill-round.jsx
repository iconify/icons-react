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
		"content": `<style>.juzp3f30s {
  fill: currentColor;
  d: path("M13 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 13 5m-.554 3.105a1 1 0 0 1 .153.094l4 3a1 1 0 0 1-1.2 1.6l-3.462-2.597l-2.861 1.717l2.37 1.186a1 1 0 0 1 .385 1.449l-1.274 1.91l7.758 2.586c.377.126.893.216 1.261.012c.363-.202.423-.69.423-1.063a1 1 0 0 1 2 0c0 2.543-2.008 3.718-4.316 2.949l-9-3h-.001l-5.999-2a1.001 1.001 0 0 1 .632-1.898l5.276 1.759l.948-1.422l-2.987-1.494a.998.998 0 0 1-.067-1.751L9.923 9.08l-6.37-3.186a1 1 0 1 1 .894-1.788Z");
}
</style><path class="juzp3f30s"/>`,
		"fallback": "coolicons:skiing-fill-round",
	});
}

export default Component;
