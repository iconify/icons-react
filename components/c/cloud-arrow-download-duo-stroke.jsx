import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f5rbwyl9e.css';
import '../../css/u/ubz-5z5nl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f5rbwyl9e"/><path class="ubz-5z5nl"/>`,
		"fallback": "pikaicons:cloud-arrow-download-duo-stroke",
	});
}

export default Component;
