import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hk5445j5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hk5445j5q"/>`,
		"fallback": "qingicon:chart-stacked-column",
	});
}

export default Component;
