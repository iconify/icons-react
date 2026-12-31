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
		"content": `<style>.rir6wsy3j {
  fill: currentColor;
  d: path("M10.436 2.123a10 10 0 0 1 8.635 2.806a10 10 0 0 1 2.806 8.635a1 1 0 0 1-1.51.697a1 1 0 0 1-.465-1.01a8 8 0 0 0-2.245-6.908a8.01 8.01 0 0 0-6.908-2.245a1 1 0 1 1-.313-1.975M3.91 6.122A10 10 0 0 1 6.122 3.91a1 1 0 1 1 1.176 1.618a8 8 0 0 0-1.77 1.77A1 1 0 1 1 3.91 6.122m-1.787 7.442a10 10 0 0 1 0-3.128a1 1 0 0 1 1.975.313a8 8 0 0 0 0 2.502a1 1 0 1 1-1.975.313m3.999 6.526a10 10 0 0 1-2.212-2.212a1 1 0 1 1 1.618-1.176a8 8 0 0 0 1.77 1.77a1.002 1.002 0 0 1-1.176 1.618m13.968-2.212a10 10 0 0 1-2.212 2.212a1 1 0 1 1-1.176-1.618a8 8 0 0 0 1.77-1.77a1.002 1.002 0 0 1 1.618 1.176m-6.526 3.999a10 10 0 0 1-3.128 0a1 1 0 0 1 .313-1.975a8 8 0 0 0 2.502 0a1 1 0 1 1 .313 1.975");
}
</style><path class="rir6wsy3j"/>`,
		"fallback": "coolicons:spinner-dashed-fill-round",
	});
}

export default Component;
