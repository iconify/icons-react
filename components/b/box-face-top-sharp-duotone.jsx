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

.jyfum9beo {
  d: path("M2.0137 5.7298L11.5638 1.1002C11.6998 1.0343 11.8489 1 12 1C12.1511 1 12.3002 1.0343 12.4362 1.1002L21.9863 5.7298L12 10.8751Z");
}

.oc_nj32cz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M23 7.4573L23 17.1523C23 17.5242 22.7937 17.8653 22.4643 18.038L13 23L13 12.6096ZM11 23L1.5357 18.038C1.2063 17.8653 1 17.5242 1 17.1523L1 7.4573L11 12.6096Z");
}
</style><g class="cuyn6tgcc"><path class="oc_nj32cz"/><path class="jyfum9beo"/></g>`,
		"fallback": "keyline-icons:box-face-top-sharp-duotone",
	});
}

export default Component;
