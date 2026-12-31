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
		"content": `<style>.nwt6w2buf {
  fill: currentColor;
  d: path("M6 2h11a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-1a1 1 0 0 1 0-2h1a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H6a2 2 0 0 0-2 2a1 1 0 0 1-2 0c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 6 2m7.106 10.553l3-6a1 1 0 1 1 1.788.894l-3 6a1 1 0 1 1-1.788-.894m-8.791-3.11a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114M13 22H3a1 1 0 0 1-1-1c0-.706.174-1.402.509-2.024a5.1 5.1 0 0 1 1.331-1.585C5.009 16.456 6.513 16 8 16s2.991.456 4.16 1.391a5.1 5.1 0 0 1 1.331 1.585c.335.622.509 1.318.509 2.024a1 1 0 0 1-1 1");
}
</style><path class="nwt6w2buf"/>`,
		"fallback": "coolicons:chalkboard-user-fill-round",
	});
}

export default Component;
