import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q4qcbkh9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q4qcbkh9e"/>`,
		"fallback": "kineticons:resend-logo",
	});
}

export default Component;
