import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cl09czbno.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cl09czbno"/>`,
		"fallback": "pullo:clock-x-thin",
	});
}

export default Component;
