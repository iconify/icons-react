import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/onqgnibrn.css';
import '../../css/h/hopqewu6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="onqgnibrn"/><path class="hopqewu6j"/>`,
		"fallback": "pikaicons:instagram-duo-stroke",
	});
}

export default Component;
