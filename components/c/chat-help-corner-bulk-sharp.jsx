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

.nksf-6b0o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.122 18H7.414l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v7.797a1.002 1.002 0 0 1-1.5.866a5.003 5.003 0 0 0-7.11 2.387a4.8 4.8 0 0 0-.39 1.884c0 .286.018.537.09.816a1 1 0 0 1-.968 1.25");
}
</style><g class="cuyn6tgcc"><path class="nksf-6b0o"/><path class="lu_kx5bpn"/></g>`,
		"fallback": "coolicons:chat-help-corner-bulk-sharp",
	});
}

export default Component;
