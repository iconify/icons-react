import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xm5i32bca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xm5i32bca"/>`,
		"fallback": "fmicon:message-text-bold",
	});
}

export default Component;
