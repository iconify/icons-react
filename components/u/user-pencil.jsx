import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p8f52r7fz.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p8f52r7fz"/>`,
		"fallback": "pullo:user-pencil",
	});
}

export default Component;
