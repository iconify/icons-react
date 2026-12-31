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
		"content": `<style>.b_qc8oywz {
  d: path("m16.828 3.757l1.415-1.414a1.002 1.002 0 0 1 1.673.448c.092.346-.007.714-.259.966l-1.414 1.415a1 1 0 0 1-1.415-1.415M14 5a3 3 0 1 1 0 6a1 1 0 0 1 0-2a.997.997 0 0 0 1-1a.997.997 0 0 0-1-1a1 1 0 0 1 0-2m7 2a1 1 0 0 1 0 2h-2a1 1 0 0 1 0-2Zm-2.757 3.828l1.414 1.415a1.002 1.002 0 0 1-.448 1.673a1 1 0 0 1-.966-.259l-1.415-1.414a1 1 0 0 1 1.415-1.415");
}

.cuyn6tgcc {
  fill: currentColor;
}

.q95mx0efm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 11.423V5a3 3 0 1 1 6 0v6.423a5.473 5.473 0 1 1-6 0");
}
</style><g class="cuyn6tgcc"><path class="q95mx0efm"/><path class="b_qc8oywz"/></g>`,
		"fallback": "coolicons:thermometer-sun-bulk-sharp",
	});
}

export default Component;
