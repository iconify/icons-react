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

.fo9rwymio {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2h2c1.317 0 2.748.335 3.707 1.293l3 3C21.665 7.252 22 8.683 22 10v4c0 1.317-.335 2.748-1.293 3.707l-3 3C16.748 21.665 15.317 22 14 22h-4c-1.317 0-2.748-.335-3.707-1.293l-3-3C2.335 16.748 2 15.317 2 14v-4c0-1.317.335-2.748 1.293-3.707l3-3C7.252 2.335 8.683 2 10 2Z");
}

.z0fnelbrb {
  d: path("M14 2c1.317 0 2.748.335 3.707 1.293l3 3C21.665 7.252 22 8.683 22 10v4c0 1.317-.335 2.748-1.293 3.707l-3 3C16.748 21.665 15.317 22 14 22h-4c-1.317 0-2.748-.335-3.707-1.293l-3-3C2.335 16.748 2 15.317 2 14v-4c0-1.317.335-2.748 1.293-3.707l3-3C7.252 2.335 8.683 2 10 2Zm-4 2c-.749 0-1.737.152-2.293.707l-3 3C4.152 8.263 4 9.251 4 10v4c0 .749.152 1.737.707 2.293l3 3C8.263 19.848 9.251 20 10 20h4c.749 0 1.737-.152 2.293-.707l3-3c.555-.556.707-1.544.707-2.293v-4c0-.749-.152-1.737-.707-2.293l-3-3C15.737 4.152 14.749 4 14 4Z");
}
</style><g class="cuyn6tgcc"><path class="fo9rwymio"/><path class="z0fnelbrb"/></g>`,
		"fallback": "coolicons:octagon-bulk-round",
	});
}

export default Component;
