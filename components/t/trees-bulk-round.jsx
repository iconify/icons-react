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
		"content": `<style>.bqyagdmep {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m4.277 8.781l2.336-3.504a1.67 1.67 0 0 1 2.774 0l2.336 3.504a2.07 2.07 0 0 1-.36 2.71L13 14.764A2.234 2.234 0 0 1 11 18H5a2.235 2.235 0 0 1-2-3.236l1.637-3.273a2.07 2.07 0 0 1-.36-2.71");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ey8wyha7c {
  d: path("m17.395 3.232l2.454 3.436l.003.004l.8 1.12a2.03 2.03 0 0 1-1.16 3.15l1.639 3.826A2.317 2.317 0 0 1 19 18h-1v3a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1h2a.33.33 0 0 0 .301-.209v-.001a.3.3 0 0 0-.008-.234l-2.212-5.162A1 1 0 0 1 18 9h1a.03.03 0 0 0 .024-.046L16.028 4.76l-1.196 1.795a1 1 0 0 1-.633.425l-.003.001a1 1 0 0 1-1.028-1.536l1.445-2.168a1.69 1.69 0 0 1 2.782-.045M7 21v-4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0");
}
</style><g class="cuyn6tgcc"><path class="bqyagdmep"/><path class="ey8wyha7c"/></g>`,
		"fallback": "coolicons:trees-bulk-round",
	});
}

export default Component;
