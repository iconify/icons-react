import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fag-5_bsb.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fag-5_bsb"/>`,
		"fallback": "pullo:folder-arrow-down-bold",
	});
}

export default Component;
