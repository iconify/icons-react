import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x2-ut9btr.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x2-ut9btr"/>`,
		"fallback": "pullo:harp",
	});
}

export default Component;
