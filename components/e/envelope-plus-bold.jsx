import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxook8boy.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nxook8boy"/>`,
		"fallback": "pullo:envelope-plus-bold",
	});
}

export default Component;
