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

.fnlx3qbbn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 1L13 1C15.2091 1 17 2.7909 17 5L17 13C17 15.2091 15.2091 17 13 17L5 17C2.7909 17 1 15.2091 1 13L1 5C1 2.7909 2.7909 1 5 1Z");
}

.s-qo2vtrd {
  fill-rule: evenodd;
  d: path("M23 14.5C23 19.1944 19.1944 23 14.5 23C9.8056 23 6 19.1944 6 14.5C6 9.8056 9.8056 6 14.5 6C19.1944 6 23 9.8056 23 14.5ZM15 11.3377L15 13C15 14.1046 14.1046 15 13 15L11.3377 15C10.7854 15 10.3377 15.4477 10.3377 16C10.3377 16.5523 10.7854 17 11.3377 17L13 17C15.2091 17 17 15.2091 17 13L17 11.3377C17 10.7854 16.5523 10.3377 16 10.3377C15.4477 10.3377 15 10.7854 15 11.3377Z");
}
</style><g class="cuyn6tgcc"><path class="fnlx3qbbn"/><path clip-rule="evenodd" class="s-qo2vtrd"/></g>`,
		"fallback": "keyline-icons:glass-circle-duotone",
	});
}

export default Component;
