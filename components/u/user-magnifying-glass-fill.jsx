import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yl-2veb_n.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yl-2veb_n"/>`,
		"fallback": "pullo:user-magnifying-glass-fill",
	});
}

export default Component;
