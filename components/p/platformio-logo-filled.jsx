import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rtdo7j1to.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rtdo7j1to"/>`,
		"fallback": "kineticons:platformio-logo-filled",
	});
}

export default Component;
