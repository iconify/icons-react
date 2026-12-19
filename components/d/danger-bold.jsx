import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vzay0yb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vzay0yb8c"/>`,
		"fallback": "fmicon:danger-bold",
	});
}

export default Component;
