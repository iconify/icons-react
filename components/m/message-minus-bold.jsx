import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rlgfignob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rlgfignob"/>`,
		"fallback": "fmicon:message-minus-bold",
	});
}

export default Component;
