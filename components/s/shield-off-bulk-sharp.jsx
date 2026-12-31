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

.ix9kpvz9u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.498 13.256L8.971 3.729q1.281-.66 2.429-1.529a1 1 0 0 1 1.2 0C14.754 3.815 17.262 4.999 20 5a1 1 0 0 1 1 1v4c0 1.645-.302 3.291-.953 4.805ZM5.827 4.827l12.628 12.628c-1.586 1.989-3.741 3.433-6.049 4.459a1 1 0 0 1-.812 0c-2.316-1.03-4.478-2.48-6.065-4.48C3.824 15.283 3 12.737 3 10V6a1 1 0 0 1 1-1c.613 0 1.225-.059 1.827-.173");
}

.lk3mfzb5t {
  d: path("M2.293 2.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414Z");
}
</style><g class="cuyn6tgcc"><path class="ix9kpvz9u"/><path class="lk3mfzb5t"/></g>`,
		"fallback": "coolicons:shield-off-bulk-sharp",
	});
}

export default Component;
