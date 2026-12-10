import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gut2ozb0y.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gut2ozb0y"/>`,
		"fallback": "pullo:clipboard-x-light",
	});
}

export default Component;
