import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fej0p0m9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fej0p0m9o"/>`,
		"fallback": "fmicon:autonio-niox-bold",
	});
}

export default Component;
