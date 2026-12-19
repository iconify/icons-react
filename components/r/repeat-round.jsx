import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j04yd4f8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j04yd4f8z"/>`,
		"fallback": "qingicon:repeat-round",
	});
}

export default Component;
