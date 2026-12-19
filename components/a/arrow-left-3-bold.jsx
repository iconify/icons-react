import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/coecz54za.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="coecz54za"/>`,
		"fallback": "fmicon:arrow-left-3-bold",
	});
}

export default Component;
