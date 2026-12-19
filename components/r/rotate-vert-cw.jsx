import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qj9qrybbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qj9qrybbd"/>`,
		"fallback": "qingicon:rotate-vert-cw",
	});
}

export default Component;
