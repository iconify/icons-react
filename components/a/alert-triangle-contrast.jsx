import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ylzakjb8x.css';
import '../../css/a/amg1rwo6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ylzakjb8x"/><path class="amg1rwo6z"/>`,
		"fallback": "pikaicons:alert-triangle-contrast",
	});
}

export default Component;
