import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lib9c8mtf.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lib9c8mtf"/>`,
		"fallback": "pullo:guitar-electric-fill",
	});
}

export default Component;
