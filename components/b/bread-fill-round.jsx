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
		"content": `<style>.h_sdwiprd {
  fill: currentColor;
  d: path("M13 4c1.606 0 3.06.964 3.686 2.443c.461 1.09.402 2.351-.112 3.412a4.2 4.2 0 0 1-1.193 1.483a1 1 0 0 0-.381.785V20H7a3 3 0 0 1-3-3v-5.394c-2.222-1.387-2.725-4.537-.828-6.434a4 4 0 0 1 1.271-.857A4 4 0 0 1 6 4Zm4.473 0H18c1.064 0 2.078.418 2.828 1.172c1.897 1.897 1.394 5.047-.828 6.434V17a3 3 0 0 1-3 3v-7.416c2.444-2.257 2.699-6.102.473-8.584");
}
</style><path class="h_sdwiprd"/>`,
		"fallback": "coolicons:bread-fill-round",
	});
}

export default Component;
