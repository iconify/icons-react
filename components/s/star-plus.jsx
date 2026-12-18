import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/enu3bn16u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="enu3bn16u"/>`,
		"fallback": "nodo:star-plus",
	});
}

export default Component;
