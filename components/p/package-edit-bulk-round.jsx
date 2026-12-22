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

.l1wqxacyg {
  d: path("M4 7h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m4 8c0-.265.105-.52.293-.707L11.586 11a2 2 0 0 1 2.828 0l.586.586c.501.5.7 1.228.523 1.914A2 2 0 0 1 15 15.414l-3.293 3.293A1 1 0 0 1 11 19H9a1 1 0 0 1-1-1Z");
}

.ozzv6mtrh {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m3.106 7.553l1-2C4.848 4.069 6.307 3 8 3h8c1.693 0 3.152 1.069 3.894 2.553l1 2c.07.139.106.292.106.447v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21H8a5 5 0 0 1-5-5V8c0-.155.036-.308.106-.447");
}
</style><g class="cuyn6tgcc"><path class="ozzv6mtrh"/><path class="l1wqxacyg"/></g>`,
		"fallback": "coolicons:package-edit-bulk-round",
	});
}

export default Component;
