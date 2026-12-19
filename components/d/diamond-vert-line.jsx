import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-vnkibaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-vnkibaa"/>`,
		"fallback": "qingicon:diamond-vert-line",
	});
}

export default Component;
