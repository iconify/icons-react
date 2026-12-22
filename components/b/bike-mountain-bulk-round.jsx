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

.h4vxa6blr {
  d: path("M7.293 2.293a1 1 0 0 1 1.414 0L12 5.586l2.293-2.293a1 1 0 0 1 1.414 0l2 2a.999.999 0 1 1-1.414 1.414L15 5.414l-2.293 2.293a1 1 0 0 1-1.414 0L8 4.414L5.707 6.707a.999.999 0 1 1-1.414-1.414ZM7.001 9H8a1 1 0 0 1 .364 1.931l.321.961L14 11.133V10a1 1 0 0 1 1-1h4a1 1 0 0 1 0 2h-3v.586l2.438 2.437a4 4 0 1 1-2.361.468l-.922-.921l-3.323 4.985A1 1 0 0 1 11 19H9.874a4 4 0 0 1-4.4 2.965a4 4 0 0 1 .088-7.942l1.294-1.293L6.279 11H4a1 1 0 0 1 0-2Zm1.47 4.943l-.548.548A4 4 0 0 1 9.874 17h.591l2.462-3.694ZM8 18a2 2 0 1 0-3.999-.001A2 2 0 0 0 8 18m8 0a2 2 0 1 0 3.999.001A2 2 0 0 0 16 18");
}

.shxql6ikt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2.315 16.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m12 0a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114M5 18a1 1 0 1 0 2 0a1 1 0 0 0-2 0m12 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="shxql6ikt"/><path class="h4vxa6blr"/></g>`,
		"fallback": "coolicons:bike-mountain-bulk-round",
	});
}

export default Component;
