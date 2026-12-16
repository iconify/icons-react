import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/znw85yglz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="znw85yglz"/>`,
		"fallback": "iconaut:lunar-node-solid",
	});
}

export default Component;
