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

.p1tmmxbuj {
  d: path("M8.106 6.553a2.116 2.116 0 0 1 3.788 0l1 2c.02.04.061.065.106.065a.12.12 0 0 0 .106-.065a2.11 2.11 0 0 1 2.495-1.083a2.1 2.1 0 0 1 1.293 1.083l3 6c.56 1.12.597 2.457.034 3.583a3.44 3.44 0 0 1-1.154 1.328A3.2 3.2 0 0 1 17 20H7a3.2 3.2 0 0 1-1.774-.536a3.44 3.44 0 0 1-1.154-1.328c-.563-1.126-.526-2.463.034-3.583Zm-2.212 8.894c-.15.295-.228.621-.228.951C5.668 17.171 6.148 18 7 18h10c.852 0 1.332-.829 1.334-1.602c0-.33-.078-.656-.228-.951l-3-6A.12.12 0 0 0 15 9.382a.12.12 0 0 0-.106.065a2.11 2.11 0 0 1-2.495 1.083a2.1 2.1 0 0 1-1.293-1.083l-1-2A.12.12 0 0 0 10 7.382a.12.12 0 0 0-.106.065Z");
}

.x0qz3pduu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m6.106 10.553l2-4a2.116 2.116 0 0 1 3.788 0l1 2c.02.04.061.065.106.065a.12.12 0 0 0 .106-.065a2.11 2.11 0 0 1 2.495-1.083a2.1 2.1 0 0 1 1.293 1.083l3 6c.56 1.12.597 2.457.034 3.583a3.44 3.44 0 0 1-1.154 1.328A3.2 3.2 0 0 1 17 20H7a3.2 3.2 0 0 1-1.774-.536a3.44 3.44 0 0 1-1.154-1.328c-.563-1.126-.526-2.463.034-3.583Z");
}
</style><g class="cuyn6tgcc"><path class="x0qz3pduu"/><path class="p1tmmxbuj"/></g>`,
		"fallback": "coolicons:mountain-bulk-round",
	});
}

export default Component;
