import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sog8dsb0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sog8dsb0v"/>`,
		"fallback": "kineticons:just-logo-filled",
	});
}

export default Component;
