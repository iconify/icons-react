import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oh419-byt.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oh419-byt"/>`,
		"fallback": "pullo:bookmark-simple-x-thin",
	});
}

export default Component;
