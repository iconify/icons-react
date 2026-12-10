import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5ebre0qj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5ebre0qj"/>`,
		"fallback": "pullo:timer-slash-fill",
	});
}

export default Component;
