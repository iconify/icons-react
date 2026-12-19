import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w2efydb6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w2efydb6d"/>`,
		"fallback": "qingicon:square-element-vert-br",
	});
}

export default Component;
