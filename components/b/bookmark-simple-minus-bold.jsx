import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lgdt7izhc.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lgdt7izhc"/>`,
		"fallback": "pullo:bookmark-simple-minus-bold",
	});
}

export default Component;
