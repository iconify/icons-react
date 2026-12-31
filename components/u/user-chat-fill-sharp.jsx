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
		"content": `<style>.sv6r-vbaq {
  fill: currentColor;
  d: path("m16.414 10l-1.707 1.707A1 1 0 0 1 13 11V3a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1ZM4.315 9.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114M13 22H3a1 1 0 0 1-1-1c0-.706.174-1.402.509-2.024a5.1 5.1 0 0 1 1.331-1.585C5.009 16.456 6.513 16 8 16s2.991.456 4.16 1.391a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-1 1");
}
</style><path class="sv6r-vbaq"/>`,
		"fallback": "coolicons:user-chat-fill-sharp",
	});
}

export default Component;
