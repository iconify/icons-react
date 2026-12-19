import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/he55gyb0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="he55gyb0z"/>`,
		"fallback": "qingicon:window-windows-simple",
	});
}

export default Component;
