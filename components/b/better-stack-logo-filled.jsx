import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/opr0e2p-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="opr0e2p-z"/>`,
		"fallback": "kineticons:better-stack-logo-filled",
	});
}

export default Component;
