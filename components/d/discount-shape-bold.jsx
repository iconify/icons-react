import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xjvcenb4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xjvcenb4v"/>`,
		"fallback": "fmicon:discount-shape-bold",
	});
}

export default Component;
