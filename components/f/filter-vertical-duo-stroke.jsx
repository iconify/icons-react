import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pnd2rt8_q.css';
import '../../css/b/byb8j8b_s.css';
import '../../css/q/qn7x3zbcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pnd2rt8_q"/><path class="byb8j8b_s"/><path class="qn7x3zbcb"/>`,
		"fallback": "pikaicons:filter-vertical-duo-stroke",
	});
}

export default Component;
