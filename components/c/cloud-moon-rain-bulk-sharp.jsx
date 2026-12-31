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

.j-cm--b3e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.667 17a3.668 3.668 0 0 1-.7-7.267A4.7 4.7 0 0 1 6.88 7.662a4.84 4.84 0 0 1 3.102-.568c2.138.322 3.657 1.935 3.959 4.057A3 3 0 0 1 13 17Z");
}

.qmc0lzb1p {
  d: path("m16.625 3.781l-.003.002a2.558 2.558 0 1 0 3.596 3.594l.001-.002c.165-.206.405-.339.668-.369h.003A1 1 0 0 1 20.993 7H21a1 1 0 0 1 1 .993V8a5.995 5.995 0 0 1-3.752 5.563a1 1 0 1 1-.75-1.854q.147-.06.289-.13h.001a4 4 0 0 0 1.555-1.383a4.56 4.56 0 0 1-5.539-5.54a3.9 3.9 0 0 0-1.233 1.284a1 1 0 1 1-1.714-1.03a5.9 5.9 0 0 1 2.188-2.132A5.93 5.93 0 0 1 16 2a1 1 0 0 1 .625 1.781M6.894 21.447a1 1 0 1 1-1.788-.894l1-2a1 1 0 1 1 1.788.894Zm4 0a1 1 0 1 1-1.788-.894l1-2a1 1 0 1 1 1.788.894Z");
}
</style><g class="cuyn6tgcc"><path class="j-cm--b3e"/><path class="qmc0lzb1p"/></g>`,
		"fallback": "coolicons:cloud-moon-rain-bulk-sharp",
	});
}

export default Component;
