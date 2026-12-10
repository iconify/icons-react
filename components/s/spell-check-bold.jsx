import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/llq3qac1w.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="llq3qac1w"/>`,
		"fallback": "pullo:spell-check-bold",
	});
}

export default Component;
