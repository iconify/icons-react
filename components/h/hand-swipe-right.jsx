import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wm633_z8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm633_z8b"/>`,
		"fallback": "qingicon:hand-swipe-right",
	});
}

export default Component;
