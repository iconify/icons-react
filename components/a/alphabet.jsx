import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g613_70yb.css';

const viewBox = {"width":297,"height":72};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g613_70yb"/>`,
		"fallback": "thesvg-color:alphabet",
	});
}

export default Component;
