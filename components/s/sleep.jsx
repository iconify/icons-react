import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yrf8c-b7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yrf8c-b7z"/>`,
		"fallback": "nodo:sleep",
	});
}

export default Component;
