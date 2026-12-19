import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jokig0pbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jokig0pbm"/>`,
		"fallback": "qingicon:shape-trapezoid-vert",
	});
}

export default Component;
