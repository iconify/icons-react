import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gqj0f6b6g.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gqj0f6b6g"/>`,
		"fallback": "pullo:bookmark-simple-x-fill",
	});
}

export default Component;
