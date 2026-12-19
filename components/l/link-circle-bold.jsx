import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ri2d-z5-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ri2d-z5-m"/>`,
		"fallback": "fmicon:link-circle-bold",
	});
}

export default Component;
