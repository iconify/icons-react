import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qrm-_tb0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qrm-_tb0a"/>`,
		"fallback": "qingicon:char-square-number-7",
	});
}

export default Component;
