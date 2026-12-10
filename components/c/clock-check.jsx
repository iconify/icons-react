import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ujck7b4mo.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ujck7b4mo"/>`,
		"fallback": "pullo:clock-check",
	});
}

export default Component;
