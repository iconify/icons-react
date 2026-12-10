import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y07lhubrn.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y07lhubrn"/>`,
		"fallback": "pullo:alarm-plus-thin",
	});
}

export default Component;
