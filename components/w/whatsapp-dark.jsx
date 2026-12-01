import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ubduiwcde.css';
import '../../css/j/jfnke8bub.css';

const viewBox = {"width":720,"height":720};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ubduiwcde"/><path class="cls-1 jfnke8bub"/>`,
		"fallback": "thesvg-color:whatsapp-dark",
	});
}

export default Component;
