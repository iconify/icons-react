import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t1r26eb2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t1r26eb2z"/>`,
		"fallback": "pikaicons:multiple-cross-cancel",
	});
}

export default Component;
