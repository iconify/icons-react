import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-_zu0b1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-_zu0b1i"/>`,
		"fallback": "qingicon:pencil-line",
	});
}

export default Component;
