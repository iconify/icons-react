import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qz3p5vbij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qz3p5vbij"/>`,
		"fallback": "qingicon:server-settings",
	});
}

export default Component;
