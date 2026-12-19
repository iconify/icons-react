import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p36s85bhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p36s85bhz"/>`,
		"fallback": "qingicon:square-element-vert-bl",
	});
}

export default Component;
