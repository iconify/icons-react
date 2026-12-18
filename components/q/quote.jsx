import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/co4j7q9nh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="co4j7q9nh"/>`,
		"fallback": "nodo:quote",
	});
}

export default Component;
