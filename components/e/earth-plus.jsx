import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e30ws5b4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e30ws5b4b"/>`,
		"fallback": "qingicon:earth-plus",
	});
}

export default Component;
