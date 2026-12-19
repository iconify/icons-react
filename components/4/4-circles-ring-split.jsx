import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ys0baieit.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ys0baieit"/>`,
		"fallback": "qingicon:4-circles-ring-split",
	});
}

export default Component;
