import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/frt8l7jxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="frt8l7jxh"/>`,
		"fallback": "qingicon:collapse-chevrons-line-vert",
	});
}

export default Component;
