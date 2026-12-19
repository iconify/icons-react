import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i5q4aqugf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i5q4aqugf"/>`,
		"fallback": "qingicon:star-sparkles-3",
	});
}

export default Component;
