import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wcrhhlu2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wcrhhlu2z"/>`,
		"fallback": "qingicon:user-list",
	});
}

export default Component;
