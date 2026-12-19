import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rxx7m6b1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rxx7m6b1a"/>`,
		"fallback": "fmicon:shield-cross-bold",
	});
}

export default Component;
