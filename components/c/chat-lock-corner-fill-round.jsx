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
		"content": `<style>.lrx1ibb6k {
  fill: currentColor;
  d: path("M2 17V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3.797a1 1 0 0 1-1.5.866a4.9 4.9 0 0 0-2.432-.668a4.9 4.9 0 0 0-2.45.603a4.9 4.9 0 0 0-1.845 1.722a4.94 4.94 0 0 0-.775 2.404a1 1 0 0 1-.161.489a5.3 5.3 0 0 0-.558 1.122a1 1 0 0 1-.942.665H9c-.764 0-1.728.143-2.293.708l-1 .999a1.71 1.71 0 0 1-1.498.485c-.461-.078-.866-.328-1.193-.655a3.4 3.4 0 0 1-.732-1.116A3.7 3.7 0 0 1 2 17m17 5h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="lrx1ibb6k"/>`,
		"fallback": "coolicons:chat-lock-corner-fill-round",
	});
}

export default Component;
