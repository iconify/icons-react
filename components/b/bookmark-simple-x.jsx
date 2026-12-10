import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hf7i50oux.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hf7i50oux"/>`,
		"fallback": "pullo:bookmark-simple-x",
	});
}

export default Component;
