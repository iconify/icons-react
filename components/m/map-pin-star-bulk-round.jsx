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

.in4534byw {
  d: path("m12.894 6.203l.816 1.631l1.931.276a1.001 1.001 0 0 1 .566 1.697l-1.386 1.386l.265 1.593a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L12 13.018l-1.653.826a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.265-1.593l-1.386-1.386a1.001 1.001 0 0 1 .566-1.697l1.931-.276l.816-1.631a.998.998 0 0 1 1.788 0");
}

.quezxpb2f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.445 21.832a20 20 0 0 1-2.482-1.956C6.192 17.322 4.001 13.878 4 10a7.98 7.98 0 0 1 2.343-5.657A7.98 7.98 0 0 1 12 2a7.98 7.98 0 0 1 5.657 2.343A7.98 7.98 0 0 1 20 10c-.001 3.878-2.192 7.322-4.963 9.876a20 20 0 0 1-2.482 1.956a1 1 0 0 1-1.11 0");
}
</style><g class="cuyn6tgcc"><path class="quezxpb2f"/><path class="in4534byw"/></g>`,
		"fallback": "coolicons:map-pin-star-bulk-round",
	});
}

export default Component;
