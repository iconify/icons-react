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

.nw-kzcccn {
  d: path("M19 18a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.vfn7o27lj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673a9.945 9.945 0 1 1 18.986-3.82a1.001 1.001 0 0 1-1.734.648A3.003 3.003 0 0 0 15 15v5.719a1 1 0 0 1-.777.975a9.9 9.9 0 0 1-3.406.18a9.9 9.9 0 0 1-2.948-.828Z");
}
</style><g class="cuyn6tgcc"><path class="vfn7o27lj"/><path class="nw-kzcccn"/></g>`,
		"fallback": "coolicons:chat-circle-warning-corner-bulk-round",
	});
}

export default Component;
