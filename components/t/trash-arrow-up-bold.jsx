import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b_zvm4bmm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b_zvm4bmm"/>`,
		"fallback": "pullo:trash-arrow-up-bold",
	});
}

export default Component;
