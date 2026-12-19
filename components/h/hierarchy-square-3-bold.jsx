import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d-d1gxbbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d-d1gxbbs"/>`,
		"fallback": "fmicon:hierarchy-square-3-bold",
	});
}

export default Component;
