import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f2en24b4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f2en24b4s"/>`,
		"fallback": "nodo:upload-check",
	});
}

export default Component;
