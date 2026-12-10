import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j54h8mrjt.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j54h8mrjt"/>`,
		"fallback": "pullo:route-fill",
	});
}

export default Component;
