import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i5yb50k-z.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i5yb50k-z"/>`,
		"fallback": "pullo:route-bold",
	});
}

export default Component;
