import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d06h6gbai.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d06h6gbai"/>`,
		"fallback": "pullo:user-magnifying-glass-thin",
	});
}

export default Component;
