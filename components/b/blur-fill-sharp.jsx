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
		"content": `<style>.yv5v-fb3c {
  fill: currentColor;
  d: path("M7.51 2a1 1 0 0 1 0 2H7.5a1 1 0 0 1 0-2Zm4.5 0a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Zm4.5 0a1 1 0 0 1 0 2h-.01a1 1 0 0 1 0-2ZM6.118 6.916a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168M3.01 6.5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm17.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2Zm-10.832 2.721a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558m-4.04.195a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m9 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168M3.01 11a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm17.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM6.118 15.916a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m4.5 0a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168M3.01 15.5a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm17.98 2a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM7.51 22H7.5a1 1 0 0 1 0-2h.01a1 1 0 0 1 0 2m4.5 0H12a1 1 0 0 1 0-2h.01a1 1 0 0 1 0 2m4.5 0h-.01a1 1 0 0 1 0-2h.01a1 1 0 0 1 0 2");
}
</style><path class="yv5v-fb3c"/>`,
		"fallback": "coolicons:blur-fill-sharp",
	});
}

export default Component;
