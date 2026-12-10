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
		"content": `<style>.you5y6bcu {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11M18 2a2 2 0 0 1 2 2v7.498a6.5 6.5 0 0 0-1-.322V4.25C19 3.56 18.44 3 17.75 3H6.25C5.56 3 5 3.56 5 4.25v15.5c0 .69.56 1.25 1.25 1.25h5.774q.346.54.788 1H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm-.5 12a.5.5 0 0 0-.5.5v4.793l-1.646-1.646a.5.5 0 1 0-.707.707l2.5 2.5a.5.5 0 0 0 .707 0l2.5-2.5a.5.5 0 1 0-.707-.707L18 19.293V14.5a.5.5 0 0 0-.5-.5m-6.185 1.5a6.5 6.5 0 0 0-.238 1H7.5a.5.5 0 0 1 0-1zM16.5 11q.114.001.212.049a6.5 6.5 0 0 0-2.674.951H7.5a.5.5 0 0 1 0-1zm0-4.5a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1z");
}
</style><path class="you5y6bcu"/>`,
		"fallback": "fluent:document-one-page-arrow-down-24-light",
	});
}

export default Component;
