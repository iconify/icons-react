import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y-uz1db1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y-uz1db1o"/>`,
		"fallback": "qingicon:apps-square-circle-arrow-vert",
	});
}

export default Component;
