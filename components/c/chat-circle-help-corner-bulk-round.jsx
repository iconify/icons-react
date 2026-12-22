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

.lu_kx5bpn {
  d: path("M15.236 14.832A3 3 0 1 1 18 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M18.01 20a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.xrohpjb2w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673C.679 11.147 2.862 5.262 7.837 2.969c4.976-2.294 10.868-.132 13.179 4.835c.409.877.687 1.809.825 2.766a.998.998 0 0 1-1.465 1.024a4.95 4.95 0 0 0-1.985-.585a4.99 4.99 0 0 0-5.001 3.041a4.8 4.8 0 0 0-.39 1.884v.024c-.011.395.06.788.208 1.154l1.326 3.316a.998.998 0 0 1-.748 1.355a9.9 9.9 0 0 1-3.189.062a10 10 0 0 1-2.728-.799Z");
}
</style><g class="cuyn6tgcc"><path class="xrohpjb2w"/><path class="lu_kx5bpn"/></g>`,
		"fallback": "coolicons:chat-circle-help-corner-bulk-round",
	});
}

export default Component;
