import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xe8z8ir8f.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xe8z8ir8f"/>`,
		"fallback": "pullo:clock-lock-bold",
	});
}

export default Component;
