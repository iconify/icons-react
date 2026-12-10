import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5e7j9o4k.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l5e7j9o4k"/>`,
		"fallback": "pullo:clipboard-x-fill",
	});
}

export default Component;
