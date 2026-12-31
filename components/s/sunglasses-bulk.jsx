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
		"content": `<style>.btpd6qnzf {
  d: path("M11 7h10a1 1 0 0 1 .992 1.124l-.781 6.248A3 3 0 0 1 18.234 17h-1.672a3 3 0 0 1-2.911-2.272L12.719 11h-1.438l-.932 3.728A3 3 0 0 1 7.438 17H5.766a3 3 0 0 1-2.977-2.628l-.781-6.248A.997.997 0 0 1 3 7Zm-6.617 4l.39 3.124a1 1 0 0 0 .993.876h1.672c.459 0 .859-.312.971-.757L9.219 11Zm15.234 0h-4.836l.81 3.243c.112.445.512.757.971.757h1.672a1 1 0 0 0 .993-.876Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.kzjriub7n {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 7h18a1 1 0 0 1 .992 1.124l-.781 6.248A3 3 0 0 1 18.234 17h-1.672a3 3 0 0 1-2.911-2.272L12.719 11h-1.438l-.932 3.728A3 3 0 0 1 7.438 17H5.766a3 3 0 0 1-2.977-2.628l-.781-6.248A.997.997 0 0 1 3 7");
}
</style><g class="cuyn6tgcc"><path class="kzjriub7n"/><path class="btpd6qnzf"/></g>`,
		"fallback": "coolicons:sunglasses-bulk",
	});
}

export default Component;
