import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ib7ul5jek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ib7ul5jek"/>`,
		"fallback": "fmicon:message-square-bold",
	});
}

export default Component;
