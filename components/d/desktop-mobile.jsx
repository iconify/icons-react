import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hnfocmbbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hnfocmbbl"/>`,
		"fallback": "biskit:desktop-mobile",
	});
}

export default Component;
