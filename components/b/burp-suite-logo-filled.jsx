import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/os802-9ws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="os802-9ws"/>`,
		"fallback": "kineticons:burp-suite-logo-filled",
	});
}

export default Component;
