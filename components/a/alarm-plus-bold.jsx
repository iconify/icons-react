import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/he3g3_b3v.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="he3g3_b3v"/>`,
		"fallback": "pullo:alarm-plus-bold",
	});
}

export default Component;
