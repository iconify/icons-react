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
		"content": `<style>.g9ub_nbot {
  fill: currentColor;
  d: path("M8.963 19.876c-1.802-1.661-3.349-3.669-4.226-5.974A10.9 10.9 0 0 1 4 10a7.98 7.98 0 0 1 2.343-5.657A7.98 7.98 0 0 1 12 2a7.98 7.98 0 0 1 5.657 2.343A7.98 7.98 0 0 1 20 10c-.001 3.878-2.192 7.322-4.963 9.876a20 20 0 0 1-2.482 1.956a1 1 0 0 1-1.11 0a20 20 0 0 1-2.482-1.956M13.71 7.834l-.816-1.631a.998.998 0 0 0-1.788 0l-.816 1.631l-1.931.276a1.001 1.001 0 0 0-.566 1.697l1.386 1.386l-.265 1.593a1 1 0 0 0 .392.968a1 1 0 0 0 1.041.09L12 13.018l1.653.826a1 1 0 0 0 1.041-.09a1 1 0 0 0 .392-.968l-.265-1.593l1.386-1.386a1.001 1.001 0 0 0-.566-1.697Z");
}
</style><path class="g9ub_nbot"/>`,
		"fallback": "coolicons:map-pin-star-fill-sharp",
	});
}

export default Component;
