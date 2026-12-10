import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ii7po2j7u.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ii7po2j7u"/>`,
		"fallback": "pullo:folder-arrow-down-fill",
	});
}

export default Component;
