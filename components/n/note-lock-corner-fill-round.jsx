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
		"content": `<style>.hm9w33b1j {
  fill: currentColor;
  d: path("M11.077 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2.337a1 1 0 0 1-1.333.943a4.94 4.94 0 0 0-2.287-.248a5 5 0 0 0-3.726 2.483a5 5 0 0 0-.656 2.209a1 1 0 0 1-.164.494a5.05 5.05 0 0 0-.771 3.617a.998.998 0 0 1-.986 1.165M19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="hm9w33b1j"/>`,
		"fallback": "coolicons:note-lock-corner-fill-round",
	});
}

export default Component;
