import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z8emv2bsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z8emv2bsa"/>`,
		"fallback": "qingicon:apple-intelligence",
	});
}

export default Component;
