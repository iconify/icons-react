import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dob3llzpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dob3llzpc"/>`,
		"fallback": "qingicon:3-circles-ring",
	});
}

export default Component;
