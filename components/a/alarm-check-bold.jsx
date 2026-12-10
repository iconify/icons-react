import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/whir0nssk.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="whir0nssk"/>`,
		"fallback": "pullo:alarm-check-bold",
	});
}

export default Component;
