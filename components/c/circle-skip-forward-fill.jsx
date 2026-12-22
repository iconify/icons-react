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
		"content": `<style>.qg071qevu {
  fill: currentColor;
  d: path("M2.786 8.107C4.936 3.02 10.804.639 15.892 2.788s7.469 8.016 5.32 13.104s-8.016 7.469-13.104 5.32S.637 13.195 2.786 8.107m7.628.479A2 2 0 0 0 7 10v4a2 2 0 0 0 3.414 1.414l2-2a2 2 0 0 0 0-2.828ZM17 15V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0");
}
</style><path class="qg071qevu"/>`,
		"fallback": "coolicons:circle-skip-forward-fill",
	});
}

export default Component;
