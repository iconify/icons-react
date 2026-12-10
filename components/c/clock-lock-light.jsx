import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eu1t6abcw.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eu1t6abcw"/>`,
		"fallback": "pullo:clock-lock-light",
	});
}

export default Component;
