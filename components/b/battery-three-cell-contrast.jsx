import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i5552j0yx.css';
import '../../css/t/tvvyx6pxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i5552j0yx"/><path class="tvvyx6pxk"/>`,
		"fallback": "pikaicons:battery-three-cell-contrast",
	});
}

export default Component;
