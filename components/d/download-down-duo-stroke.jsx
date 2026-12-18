import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v0aicgbdr.css';
import '../../css/p/p32r-qhzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v0aicgbdr"/><path class="p32r-qhzo"/>`,
		"fallback": "pikaicons:download-down-duo-stroke",
	});
}

export default Component;
