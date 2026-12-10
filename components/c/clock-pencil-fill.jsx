import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-xwoo3cn.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-xwoo3cn"/>`,
		"fallback": "pullo:clock-pencil-fill",
	});
}

export default Component;
