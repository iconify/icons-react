import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y7x5t3bfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y7x5t3bfv"/>`,
		"fallback": "tabler:device-screen-filled",
	});
}

export default Component;
