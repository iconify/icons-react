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
		"content": `<style>.a4d89lb3n {
  d: path("M2 21c0-2.44 1.27-4.704 3.353-5.975a6.99 6.99 0 0 1 6.842-.254a.999.999 0 1 1-.914 1.778A4.9 4.9 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0m14.707-5.707L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.jcvte2bxt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m9 8.803V20c-.002.252.028.507.09.751A1 1 0 0 1 12.121 22H3a1 1 0 0 1-1-1a7 7 0 0 1 .938-3.499a7 7 0 0 1 9.561-2.564c.31.178.501.508.501.866");
}
</style><g class="cuyn6tgcc"><path class="jcvte2bxt"/><path class="a4d89lb3n"/></g>`,
		"fallback": "coolicons:user-close-corner-bulk-round",
	});
}

export default Component;
