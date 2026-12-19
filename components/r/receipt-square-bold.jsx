import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nssky7bnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nssky7bnf"/>`,
		"fallback": "fmicon:receipt-square-bold",
	});
}

export default Component;
