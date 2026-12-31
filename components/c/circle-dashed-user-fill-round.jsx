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
		"content": `<style>.ubl8b8z4n {
  fill: currentColor;
  d: path("M10.436 2.123a10 10 0 0 1 3.128 0a1 1 0 0 1-.313 1.975a8 8 0 0 0-2.502 0a1 1 0 1 1-.313-1.975M3.91 6.122A10 10 0 0 1 6.122 3.91a1 1 0 1 1 1.176 1.618a8 8 0 0 0-1.77 1.77A1 1 0 1 1 3.91 6.122M17.878 3.91a10 10 0 0 1 2.212 2.212a1 1 0 1 1-1.618 1.176a8 8 0 0 0-1.77-1.77a1 1 0 1 1 1.176-1.618M8.315 8.443a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m-6.192 5.121a10 10 0 0 1 0-3.128a1 1 0 0 1 1.975.313a8 8 0 0 0 0 2.502a1 1 0 1 1-1.975.313m19.754-3.128a10 10 0 0 1 0 3.128a1 1 0 0 1-1.975-.313a8 8 0 0 0 0-2.502a1 1 0 1 1 1.975-.313m-15.22 7.519a8.28 8.28 0 0 1 10.686 0q.631-.566 1.129-1.253a1.002 1.002 0 0 1 1.618 1.176a10 10 0 0 1-9.656 3.999a10 10 0 0 1-6.524-3.999a1 1 0 1 1 1.618-1.176q.498.687 1.129 1.253");
}
</style><path class="ubl8b8z4n"/>`,
		"fallback": "coolicons:circle-dashed-user-fill-round",
	});
}

export default Component;
