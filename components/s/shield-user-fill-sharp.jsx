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
		"content": `<style>.bl7xb6b0k {
  fill: currentColor;
  d: path("M3 10V6a1 1 0 0 1 1-1c2.738-.001 5.246-1.185 7.4-2.8a1 1 0 0 1 1.2 0C14.754 3.815 17.262 4.999 20 5a1 1 0 0 1 1 1v4c-.001 5.745-3.532 9.663-8.594 11.914a1 1 0 0 1-.812 0C6.532 19.663 3.001 15.745 3 10m6.236-1.168a3 3 0 1 0 5.527 2.335a3 3 0 0 0-5.527-2.335M12 19.9c1.605-.758 3.119-1.747 4.336-3.049a6 6 0 0 0-8.672 0C8.881 18.153 10.395 19.142 12 19.9");
}
</style><path class="bl7xb6b0k"/>`,
		"fallback": "coolicons:shield-user-fill-sharp",
	});
}

export default Component;
