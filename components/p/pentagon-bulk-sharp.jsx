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
		"content": `<style>.ajm-ahblu {
  d: path("M21.614 9.211a1 1 0 0 1 .351 1.052l-3 11A1 1 0 0 1 18 22H6a1 1 0 0 1-.965-.737l-3-11a1 1 0 0 1 .351-1.052l9-7a1 1 0 0 1 1.228 0ZM12 4.267L4.14 10.38L6.764 20h10.472l2.624-9.62Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.tl-m3ln6q {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.614 2.211l9 7a1 1 0 0 1 .351 1.052l-3 11A1 1 0 0 1 18 22H6a1 1 0 0 1-.965-.737l-3-11a1 1 0 0 1 .351-1.052l9-7a1 1 0 0 1 1.228 0");
}
</style><g class="cuyn6tgcc"><path class="tl-m3ln6q"/><path class="ajm-ahblu"/></g>`,
		"fallback": "coolicons:pentagon-bulk-sharp",
	});
}

export default Component;
