import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vh7rsbm7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vh7rsbm7v"/>`,
		"fallback": "qingicon:feather-pen-ai",
	});
}

export default Component;
