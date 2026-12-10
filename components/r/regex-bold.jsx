import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/opa8w6h1o.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="opa8w6h1o"/>`,
		"fallback": "pullo:regex-bold",
	});
}

export default Component;
