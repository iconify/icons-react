import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vip5y63oi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vip5y63oi"/>`,
		"fallback": "kineticons:jupyter-logo-filled",
	});
}

export default Component;
