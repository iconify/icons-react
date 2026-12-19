import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kp267-0ba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kp267-0ba"/>`,
		"fallback": "fmicon:export-3-bold",
	});
}

export default Component;
