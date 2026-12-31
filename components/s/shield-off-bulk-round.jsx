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

.lk3mfzb5t {
  d: path("M2.293 2.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414Z");
}

.ml6ztlb8e {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m18.498 13.256l-9.41-9.411a14 14 0 0 0 2.261-1.604a1 1 0 0 1 1.302 0C14.431 3.765 16.595 4.999 19 5a2 2 0 0 1 2 2v3c0 1.645-.302 3.291-.953 4.805ZM5.938 4.938l12.517 12.517c-1.586 1.989-3.741 3.433-6.049 4.459a1 1 0 0 1-.812 0c-2.316-1.03-4.478-2.48-6.065-4.48C3.824 15.283 3 12.737 3 10V7a2 2 0 0 1 2-2q.471 0 .938-.062");
}
</style><g class="cuyn6tgcc"><path class="ml6ztlb8e"/><path class="lk3mfzb5t"/></g>`,
		"fallback": "coolicons:shield-off-bulk-round",
	});
}

export default Component;
