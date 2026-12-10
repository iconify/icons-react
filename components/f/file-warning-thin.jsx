import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wln1sybas.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wln1sybas"/>`,
		"fallback": "pullo:file-warning-thin",
	});
}

export default Component;
