import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vj2xl7b8k.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vj2xl7b8k"/>`,
		"fallback": "pullo:money-bag-bold",
	});
}

export default Component;
