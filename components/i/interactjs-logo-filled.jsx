import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/viddv6b0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="viddv6b0z"/>`,
		"fallback": "kineticons:interactjs-logo-filled",
	});
}

export default Component;
