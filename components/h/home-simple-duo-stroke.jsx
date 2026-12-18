import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iq53eobln.css';
import '../../css/e/e3kqj2kge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iq53eobln"/><path class="e3kqj2kge"/>`,
		"fallback": "pikaicons:home-simple-duo-stroke",
	});
}

export default Component;
