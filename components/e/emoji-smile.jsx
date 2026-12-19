import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr6tj6bwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zr6tj6bwc"/>`,
		"fallback": "qingicon:emoji-smile",
	});
}

export default Component;
