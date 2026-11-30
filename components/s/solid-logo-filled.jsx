import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iw1a66hbf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iw1a66hbf"/>`,
		"fallback": "kineticons:solid-logo-filled",
	});
}

export default Component;
