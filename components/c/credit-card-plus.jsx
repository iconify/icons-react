import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a0py960vl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a0py960vl"/>`,
		"fallback": "qingicon:credit-card-plus",
	});
}

export default Component;
