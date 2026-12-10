import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/az8magbhm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="az8magbhm"/>`,
		"fallback": "pullo:replace-bold",
	});
}

export default Component;
