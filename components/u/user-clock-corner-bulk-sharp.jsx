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

.ry8oizbuj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m6.577 15H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .714-3.079a6.9 6.9 0 0 1 1.995-2.452a6.9 6.9 0 0 1 2.878-1.323a6.9 6.9 0 0 1 3.165.075a1.003 1.003 0 0 1 .688 1.319a7 7 0 0 0-.445 2.549c.01.87.183 1.731.509 2.537A1 1 0 0 1 10.577 22");
}

.xw00msh4z {
  d: path("M13.098 18.995a5.002 5.002 0 0 1 9.802-1.99a5 5 0 0 1-3.905 5.895a5 5 0 0 1-5.897-3.905M2 21a7 7 0 0 1 2.696-5.52a6.99 6.99 0 0 1 6.007-1.271a1 1 0 1 1-.492 1.938A5 5 0 0 0 9 16c-1.332 0-2.597.52-3.536 1.464A4.97 4.97 0 0 0 4 21a1 1 0 0 1-2 0m13.059-3.597a3 3 0 1 0 5.882 1.192a3 3 0 0 0-5.882-1.192M19 17a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><g class="cuyn6tgcc"><path class="ry8oizbuj"/><path class="xw00msh4z"/></g>`,
		"fallback": "coolicons:user-clock-corner-bulk-sharp",
	});
}

export default Component;
