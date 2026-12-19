import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yhn0rkb4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yhn0rkb4h"/>`,
		"fallback": "qingicon:whiteboard",
	});
}

export default Component;
