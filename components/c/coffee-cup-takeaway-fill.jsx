import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e0kvxbm3u.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e0kvxbm3u"/>`,
		"fallback": "pullo:coffee-cup-takeaway-fill",
	});
}

export default Component;
