import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y147et0vp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y147et0vp"/>`,
		"fallback": "qingicon:message-circle-arrow-left",
	});
}

export default Component;
