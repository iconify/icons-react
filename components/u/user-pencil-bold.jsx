import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/px6j9gbte.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="px6j9gbte"/>`,
		"fallback": "pullo:user-pencil-bold",
	});
}

export default Component;
