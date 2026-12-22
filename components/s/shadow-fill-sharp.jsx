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
		"content": `<style>.jkd9b_buq {
  fill: currentColor;
  d: path("M2.786 8.107C4.936 3.02 10.804.639 15.892 2.788s7.469 8.016 5.32 13.104s-8.016 7.469-13.104 5.32S.637 13.195 2.786 8.107M12.01 5H12a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M12 10h6a1 1 0 0 0 0-2h-6a1 1 0 0 0 0 2m7 1h-7a1 1 0 0 0 0 2h7a1 1 0 0 0 0-2m-7 5h6a1 1 0 0 0 0-2h-6a1 1 0 0 0 0 2m0 3h.01a1 1 0 0 0 0-2H12a1 1 0 0 0 0 2");
}
</style><path class="jkd9b_buq"/>`,
		"fallback": "coolicons:shadow-fill-sharp",
	});
}

export default Component;
